'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, Sun, Moon, LayoutDashboard, List, Tag, User } from 'lucide-react'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev
      if (next) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      return next
    })
  }

  if (typeof window !== 'undefined' && document.documentElement.classList.contains('dark')) {
    setDark(true)
  }

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 blueprint-logo"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-mono text-xs font-bold text-muted-foreground">SIDDH'S</span>
          <span className="logo-part-accent">BLUEPRINT</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink href="/" label="Home" icon={<LayoutDashboard size={16} />} />
          <NavLink href="/posts" label="Posts" icon={<List size={16} />} />
          <NavLink href="/categories" label="Categories" icon={<List size={16} />} />
          <NavLink href="/tags" label="Tags" icon={<Tag size={16} />} />
          <NavLink href="/about" label="About" icon={<User size={16} />} />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-accent hover:text-accent-foreground"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 space-y-3">
          <MobileLink href="/" label="Home" icon={<LayoutDashboard size={16} />} />
          <MobileLink href="/posts" label="Posts" icon={<List size={16} />} />
          <MobileLink href="/categories" label="Categories" icon={<List size={16} />} />
          <MobileLink href="/tags" label="Tags" icon={<Tag size={16} />} />
          <MobileLink href="/about" label="About" icon={<User size={16} />} />
        </div>
      )}
    </nav>
  )
}

function NavLink({
  href,
  label,
  icon,
}: {
  href: string
  label: string
  icon: React.ReactNode
}) {
  const [isActive, setIsActive] = useState(false)

  return (
    <Link
      href={href}
      className="flex items-center gap-2 px-3 py-2 rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
      onClick={() => setIsActive(true)}
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}

function MobileLink({
  href,
  label,
  icon,
}: {
  href: string
  label: string
  icon: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 py-2 text-sm rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}
