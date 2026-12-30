---
title: "I Audited My Own Home Network for Security Holes"
subtitle: "What a weekend with Nmap, arp-scan, and a hard look at my router found"
description: "A hands-on walkthrough of auditing a home network for security issues — unknown devices, open ports, weak Wi-Fi settings, and what actually got fixed."
cover: /images/posts/home-network-audit.png
categories:
  - Cybersecurity
tags:
  - Linux
  - networking
  - homelab
  - Self Hosting
  - hacking
date: 2026-11-11 12:10:00
featured: true
version: "v1.0"
---

![I audited my own home network for security holes](/images/posts/home-network-audit.png)

## Why bother auditing your own network

It's easy to assume "it's just my home Wi-Fi, who cares." But a home network today usually has more exposed surface than most small offices did a decade ago — smart plugs, a NAS, a few Docker hosts, a kid's tablet, a guest's phone that was never removed from Wi-Fi. I decided to actually go through mine properly instead of assuming it was fine.

Here's what I used, what I found, and what I fixed — so you can run the same pass on yours in an evening.

## Step 1: Find every device actually on the network

Don't trust your router's "connected devices" page — it's often incomplete or just wrong. I used `arp-scan` for a fast local sweep:

```bash
sudo arp-scan --localnet
```

And `nmap` for a more thorough host discovery pass:

```bash
sudo nmap -sn 192.168.1.0/24
```

**What I found:** two devices I didn't recognize at first glance. One turned out to be a smart bulb I'd forgotten existed. The other was an old phone still connected from a visit months ago — not malicious, just sloppy hygiene. Still, if I didn't recognize it, neither would I notice if something actually unwanted joined.

**Fix:** renamed every device in the router's device list to something identifiable, and kicked the stale connection off.

## Step 2: Port-scan your own devices

For each device that matters (NAS, servers, anything self-hosted), I ran a proper port scan from another machine on the same network:

```bash
nmap -sV -p- 192.168.1.50
```

`-p-` scans all 65535 ports, not just the common 1000 — slower, but it's the only way to actually know what's listening.

**What I found:** a management interface on my NAS that I'd set up once for a one-time task and never closed back down. Also a service I'd forgotten was still bound to `0.0.0.0` instead of `127.0.0.1`, meaning it was reachable from any device on the LAN, not just the host itself.

**Fix:** closed the management interface, and rebound the forgotten service to localhost-only since nothing else on the network needed to talk to it.

## Step 3: Check what's actually exposed to the internet

Your router is your real perimeter. From outside your network (phone on mobile data works fine), check what's actually reachable:

```bash
nmap -Pn your.public.ip -p 1-1000
```

Or just use an external tool like [Shodan](https://www.shodan.io/) or [canyouseeme.org](https://canyouseeme.org/) to check specific ports without needing a second network.

**What I found:** a port-forward rule I'd set up for a game server over a year ago that I never removed. It wasn't actively dangerous, but it was one more thing an attacker didn't need to work for.

**Fix:** audited every port-forward rule in the router, removed anything not actively in use, and documented the ones that stayed with a reason why.

## Step 4: Review Wi-Fi settings properly

A few things worth checking that people set once and never revisit:

- **WPA3 if your devices support it**, WPA2-AES at minimum — never WPA/TKIP or (god forbid) WEP
- **WPS disabled.** It's a convenience feature with a long history of being trivially brute-forceable
- **Guest network actually isolated** from the main LAN, not just a separate SSID on the same subnet
- **Router admin password changed** from the default — sounds obvious, still worth double-checking
- **Router firmware up to date** — most people never check this after initial setup

**What I found:** WPS was still enabled. Had been since the router was first set up. No idea for how long.

**Fix:** disabled it, verified over a second scan that it was actually off (some routers lie about this in the UI).

## Step 5: Look at what your devices are phoning home to

This one's less common advice but worth it: run a quick DNS query log on your router or a Pi-hole if you have one, and look at what's leaving your network. You'll be surprised how much "smart" home gear talks to servers you've never heard of, constantly.

```bash
# if you're running Pi-hole
pihole -t
```

**What I found:** nothing alarming, but a genuinely useful list of exactly which devices talk to which third parties — which is good baseline knowledge to have before something *does* look wrong later.

## The actual takeaway

None of what I found was a five-alarm fire. That's kind of the point — most home network security isn't about catching a sophisticated attacker, it's about closing the dozen small gaps that accumulate from "I'll fix that later" over years of normal use. An hour with `nmap` and `arp-scan` is enough to find most of them.

If you've never done this pass on your own network, do it this weekend. You'll probably find at least one thing you forgot was even there.
