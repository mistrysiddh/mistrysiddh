import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import { Mail, Github, Linkedin, X, Youtube } from 'lucide-react'

export const metadata = {
  title: 'About',
  description: 'About Siddh Mistry and Siddh’s Blueprint.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 py-12">
        <header className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight mb-4">About</h1>
          <p className="text-lg text-muted-foreground">
            Siddh Mistry — Deputy Manager (Training), Industrial Automation & PLC.
          </p>
        </header>

        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Bio</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            I train engineers on PLC programming, industrial automation, and Industry 4.0 — Mitsubishi
            and Siemens control systems, HMI development, and the lean-manufacturing practices that keep
            a shop floor running. This blog is where I write down the same things I teach in the training
            room: systems, automation, and the tools that make them easier to maintain.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Over 6,000 man-days of training delivered across MSIL vendors. Teams trained on Power BI,
            Excel, and PowerPoint for data reporting. Developed and maintain the MACE training website.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Experience</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold">Deputy Manager (Training)</h3>
              <p className="text-sm text-muted-foreground">Maruti Suzuki Centre for Excellence</p>
              <p className="text-sm font-mono text-muted-foreground">03/2021 — Present</p>
              <p className="text-sm text-muted-foreground mt-2">
                Deliver technical training on PLC programming, HMI development, mechatronics,
                Industry 4.0, cybersecurity awareness, 3D printing, and DOJO Room implementation.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Intern</h3>
              <p className="text-sm text-muted-foreground">Maruti Suzuki Centre for Excellence</p>
              <p className="text-sm font-mono text-muted-foreground">06/2019 — 12/2019</p>
              <p className="text-sm text-muted-foreground mt-2">
                Trained on PLC programming (Mitsubishi FX/Q series, Siemens S7-300/S7-1500,
                Mitsubishi GOT2000) and MS Office. Built a 3D printing project on an open-source
                circuit and software stack.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              ['PLC & Controls', ['Mitsubishi FX/Q', 'Siemens S7-300/1500', 'GX Works2', 'TIA Portal']],
              ['HMI', ['Mitsubishi GOT 1000/2000', 'Siemens TP', 'GT Designer']],
              ['Data & Reporting', ['Power BI', 'Excel', 'PowerPoint', 'Word']],
              ['Automation', ['Industry 4.0', '3D Printing', 'Lean Mfg.', 'DOJO Room']],
              ['Security Awareness', ['Cybersecurity Training']],
            ].map(([group, items], idx) => {
              const itemList = items as string[];
              return (
              <div key={idx} className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">{group}</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {itemList.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              );
            })}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Connect</h2>
          <div className="flex gap-4">
            <SocialLink href="mailto:hello@mistrysiddh.com" label="Email" icon={<Mail size={20} />} />
            <SocialLink href="https://github.com/mistrysiddh" label="GitHub" icon={<Github size={20} />} />
            <SocialLink href="https://www.linkedin.com/in/siddhmistry/" label="LinkedIn" icon={<Linkedin size={20} />} />
            <SocialLink href="https://x.com/mrsiddhmistry" label="X / Twitter" icon={<X size={20} />} />
            <SocialLink href="https://www.youtube.com/@mistrysiddh" label="YouTube" icon={<Youtube size={20} />} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="flex items-center gap-2 px-3 py-2 rounded border border-border text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
      aria-label={label}
    >
      {icon}
    </a>
  )
}
