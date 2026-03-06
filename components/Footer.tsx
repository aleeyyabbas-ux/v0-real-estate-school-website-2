'use client'

import Link from 'next/link'
import { Mail, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
              <span className="font-display font-bold text-lg text-accent">B</span>
            </div>
            <h3 className="font-display font-bold text-lg mb-3">Blackhaus</h3>
            <p className="font-body text-sm text-primary-foreground/80 leading-relaxed">
              Master real estate investing and new construction with industry experts.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-6 text-base">Quick Links</h4>
            <div className="space-y-3 font-body text-sm">
              <Link href="/about" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                About
              </Link>
              <Link href="/academy" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Academy
              </Link>
              <Link href="/projects" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Projects
              </Link>
              <Link href="/blog" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Blog
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold mb-6 text-base">Legal</h4>
            <div className="space-y-3 font-body text-sm">
              <Link href="/terms" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Terms & Conditions
              </Link>
              <Link href="/faq" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                FAQ
              </Link>
            </div>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-display font-semibold mb-6 text-base">Connect</h4>
            <div className="flex gap-3 mb-6">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-11 h-11 rounded-full bg-accent/10 hover:bg-accent text-primary-foreground hover:text-primary flex items-center justify-center transition-all duration-300 border border-primary-foreground/20 hover:border-accent"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-11 h-11 rounded-full bg-accent/10 hover:bg-accent text-primary-foreground hover:text-primary flex items-center justify-center transition-all duration-300 border border-primary-foreground/20 hover:border-accent"
                aria-label="Twitter"
                title="Twitter"
              >
                <Twitter size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-11 h-11 rounded-full bg-accent/10 hover:bg-accent text-primary-foreground hover:text-primary flex items-center justify-center transition-all duration-300 border border-primary-foreground/20 hover:border-accent"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-11 h-11 rounded-full bg-accent/10 hover:bg-accent text-primary-foreground hover:text-primary flex items-center justify-center transition-all duration-300 border border-primary-foreground/20 hover:border-accent"
                aria-label="Facebook"
                title="Facebook"
              >
                <Facebook size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="mailto:hello@blackhaus.com"
                className="group w-11 h-11 rounded-full bg-accent/10 hover:bg-accent text-primary-foreground hover:text-primary flex items-center justify-center transition-all duration-300 border border-primary-foreground/20 hover:border-accent"
                aria-label="Email"
                title="Email"
              >
                <Mail size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
            <p className="font-body text-xs text-primary-foreground/70">
              hello@blackhaus.com
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center font-body text-sm text-primary-foreground/70">
          <p>&copy; {new Date().getFullYear()} Blackhaus University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
