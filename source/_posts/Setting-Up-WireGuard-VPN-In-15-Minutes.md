---
title: "Setting Up WireGuard VPN in 15 Minutes"
subtitle: "The fastest, leanest VPN you can self-host"
description: "A fast, practical WireGuard VPN setup guide — server config, client config, and how to actually connect, from scratch in about 15 minutes."
cover: /images/posts/wireguard-vpn-setup.png
categories:
  - Self Hosting
tags:
  - VPN
  - WireGuard
  - Linux
  - Self Hosting
  - Cybersecurity
date: 2026-11-11 12:30:00
featured: true
version: "v1.0"
---

![Setting up WireGuard VPN in 15 minutes](/images/posts/wireguard-vpn-setup.png)

## Why WireGuard over OpenVPN

If you've set up OpenVPN before, you know the pain: certificate authorities, `.ovpn` config bundles, sluggish throughput. **WireGuard** is a different approach entirely — modern cryptography, a tiny codebase (easy to audit, hard to hide bugs in), and it's fast enough that you'll barely notice it's running. It's also baked into the Linux kernel since 5.6, so there's no sketchy third-party kernel module to install.

Here's the whole setup — one server, one client — in about 15 minutes.

![One tunnel, two peers](/images/posts/wireguard-tunnel.svg)

## Step 1: Install WireGuard on the server

```bash
sudo apt update
sudo apt install wireguard
```

## Step 2: Generate keys for the server

```bash
cd /etc/wireguard
umask 077
wg genkey | tee server_private.key | wg pubkey > server_public.key
```

`umask 077` matters — it makes sure the private key file isn't readable by other users on the box.

## Step 3: Generate keys for the client

Do this on the client machine (or just run it again on the server and copy the keys over):

```bash
wg genkey | tee client_private.key | wg pubkey > client_public.key
```

## Step 4: Write the server config

```ini
# /etc/wireguard/wg0.conf
[Interface]
PrivateKey = <paste server_private.key>
Address = 10.8.0.1/24
ListenPort = 51820
PostUp = iptables -A FORWARD -i wg0 -j ACCEPT; iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
PostDown = iptables -D FORWARD -i wg0 -j ACCEPT; iptables -t nat -D POSTROUTING -o eth0 -j MASQUERADE

[Peer]
PublicKey = <paste client_public.key>
AllowedIPs = 10.8.0.2/32
```

Replace `eth0` with whatever your server's actual internet-facing interface is — check with `ip a` if you're not sure.

## Step 5: Write the client config

```ini
# client.conf
[Interface]
PrivateKey = <paste client_private.key>
Address = 10.8.0.2/24
DNS = 1.1.1.1

[Peer]
PublicKey = <paste server_public.key>
Endpoint = your.server.ip:51820
AllowedIPs = 0.0.0.0/0
PersistentKeepalive = 25
```

Two settings worth understanding, not just copy-pasting:

- **`AllowedIPs = 0.0.0.0/0`** routes *all* client traffic through the tunnel — full VPN mode. If you only want to reach your home network (not route your general internet traffic through it), narrow this to your LAN range, e.g. `192.168.1.0/24`.
- **`PersistentKeepalive = 25`** sends a keepalive packet every 25 seconds. Without it, NAT on your router or mobile carrier will silently drop the "connection" (WireGuard is connectionless/UDP) after a period of inactivity, and you won't notice until you try to use it.

## Step 6: Open the port and enable IP forwarding

On the server, allow IP forwarding so it can actually route traffic between the tunnel and the internet:

```bash
echo 'net.ipv4.ip_forward=1' | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

Then forward UDP port 51820 to your server in your router's settings — same place you'd forward any other port.

## Step 7: Bring it up

On the server:

```bash
sudo wg-quick up wg0
sudo systemctl enable wg-quick@wg0   # start on boot
```

On the client (Linux):

```bash
sudo wg-quick up ./client.conf
```

On iOS/Android/macOS/Windows, just import `client.conf` into the official WireGuard app — it reads the same format directly, no conversion needed.

## Step 8: Verify it's actually working

```bash
sudo wg show
```

You should see the peer listed with a recent "latest handshake" timestamp. If that timestamp never updates, the most common culprits are: the port isn't actually forwarded, a firewall is blocking UDP 51820, or you copied a key wrong somewhere.

Then from the client, confirm your traffic is actually routing through:

```bash
curl ifconfig.me
```

That should now show your server's public IP, not your actual location.

## Adding a second client

Each new device is just another `[Peer]` block on the server and a new key pair:

```ini
[Peer]
PublicKey = <new client's public key>
AllowedIPs = 10.8.0.3/32
```

Restart the interface to pick up the change:

```bash
sudo wg-quick down wg0 && sudo wg-quick up wg0
```

That's it — no certificate authority to manage, no revocation lists, no bloated config bundles. Just key pairs and IP ranges. This is genuinely the fastest "set up my own VPN" path there is right now.
