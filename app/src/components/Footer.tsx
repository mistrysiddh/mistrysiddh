import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/80 backdrop-blur py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-muted-foreground">SIDDH'S</span>
            <span className="logo-part-accent font-bold">BLUEPRINT</span>
          </div>
          <p className="text-sm text-muted-foreground">
            A living engineering blueprint — technical writing on Linux, containers, networking,
            security, AI, automation, cloud and self-hosted infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-sm">
          <div>
            <h3 className="font-semibold mb-3">Site</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><Link href="/posts" className="hover:text-foreground transition-colors">Posts</Link></li>
              <li><Link href="/categories" className="hover:text-foreground transition-colors">Categories</Link></li>
              <li><Link href="/tags" className="hover:text-foreground transition-colors">Tags</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Author</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="mailto:hello@mistrysiddh.com" className="hover:text-foreground transition-colors">hello@mistrysiddh.com</a></li>
              <li><a href="https://github.com/mistrysiddh" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/siddhmistry/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LinkedIn</a></li>
              <li><a href="https://x.com/mrsiddhmistry" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">X / Twitter</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Topics</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>Linux</li>
              <li>Docker</li>
              <li>Networking</li>
              <li>Cybersecurity</li>
              <li>AI</li>
              <li>Automation</li>
              <li>Cloud</li>
              <li>Self Hosting</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">YouTube</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="https://www.youtube.com/@mistrysiddh" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">@mistrysiddh</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Siddh Mistry — CC BY-NC 4.0 • Built with Next.js + Tailwind
        </div>
      </div>
    </footer>
  )
}
