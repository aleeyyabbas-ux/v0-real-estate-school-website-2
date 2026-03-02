'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { href: '/', label: 'Home' },
    { href: '/academy', label: 'Academy' },
    { href: '/projects', label: 'Featured Projects' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">B</span>
            </div>
            <span className="font-display font-bold text-xl text-primary hidden sm:inline">
              Blackhaus University
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-accent transition-colors font-body text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="https://blackhausuniversity.kajabi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block bg-accent text-accent-foreground px-6 py-2 rounded-lg font-body font-semibold hover:bg-secondary transition-colors text-sm"
          >
            Enroll Now
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-border pt-4">
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-foreground hover:text-accent transition-colors py-2 font-body text-sm"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://blackhausuniversity.kajabi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-accent text-accent-foreground px-4 py-2 rounded-lg font-body font-semibold hover:bg-secondary transition-colors text-sm text-center mt-4"
            >
              Enroll Now
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
