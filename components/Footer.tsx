'use client'

import Link from 'next/link'
import { Mail, Linkedin, Twitter } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-lg mb-2">Blackhaus University</h3>
            <p className="font-body text-sm text-primary-foreground/80">
              Master real estate investing and new construction with industry experts.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 font-body text-sm">
              <Link href="/academy" className="hover:text-accent transition-colors">
                Academy
              </Link>
              <Link href="/projects" className="block hover:text-accent transition-colors">
                Projects
              </Link>
              <Link href="/blog" className="block hover:text-accent transition-colors">
                Blog
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold mb-4">Legal</h4>
            <div className="space-y-2 font-body text-sm">
              <Link href="/terms" className="hover:text-accent transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/faq" className="block hover:text-accent transition-colors">
                FAQ
              </Link>
            </div>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="mailto:info@blackhaus.com"
                className="hover:text-accent transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center font-body text-sm text-primary-foreground/70">
          <p>&copy; {new Date().getFullYear()} Blackhaus University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
