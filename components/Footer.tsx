'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Youtube, Linkedin, Facebook } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="relative w-12 h-12 rounded-lg overflow-hidden mb-4">
              <Image 
                src="/images/blackhaus-logo.jpg" 
                alt="Blackhaus University" 
                fill 
                className="object-cover"
              />
            </div>
            <h3 className="font-display font-bold text-lg mb-3">Blackhaus</h3>
            <p className="font-body text-sm text-primary-foreground/80 leading-relaxed mb-6">
              Master real estate investing and new construction with industry experts.
            </p>
            {/* Social Media Links */}
            <div className="flex gap-3">
              <a 
                href="https://instagram.com/blackhausuniversity" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-110"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://youtube.com/@blackhausuniversity" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-110"
                aria-label="Subscribe on YouTube"
              >
                <Youtube size={18} />
              </a>
              <a 
                href="https://linkedin.com/company/blackhausuniversity" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-110"
                aria-label="Connect on LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://facebook.com/blackhausuniversity" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300 hover:scale-110"
                aria-label="Like us on Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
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
