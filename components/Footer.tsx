'use client'

import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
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
              <Link href="/" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Home
              </Link>
              <Link href="/about" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                About Us
              </Link>
              <Link href="/academy" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Academy
              </Link>
              <Link href="/projects" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Student Projects
              </Link>
              <Link href="/blog" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Blog
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-semibold mb-6 text-base">Resources</h4>
            <div className="space-y-3 font-body text-sm">
              <Link href="/help" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                FAQ
              </Link>
              <Link href="/glossary" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Glossary
              </Link>
              <Link href="/contact" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Contact Us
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
              <Link href="/privacy" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Privacy Policy
              </Link>
              <Link href="/disclaimer" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Disclaimer
              </Link>
            </div>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-display font-semibold mb-6 text-base">Community</h4>
            <div className="space-y-3 font-body text-sm">
              <Link href="/testimonials" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Testimonials
              </Link>
              <Link href="/careers" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Careers
              </Link>
              <Link href="/sitemap" className="block hover:text-accent transition-colors hover:translate-x-1 duration-300">
                Sitemap
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-3 pb-2 text-center font-body text-sm text-primary-foreground/70">
          <p>&copy; {new Date().getFullYear()} Blackhaus University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
