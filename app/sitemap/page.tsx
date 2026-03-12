import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('sitemap')

export default function SitemapPage() {
  const sections = [
    {
      title: 'Main Pages',
      links: [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About Us' },
        { href: '/academy', label: 'Academy' },
        { href: '/projects', label: 'Student Projects' },
        { href: '/blog', label: 'Blog' },
      ]
    },
    {
      title: 'Support & Resources',
      links: [
        { href: '/help', label: 'Help Center' },
        { href: '/glossary', label: 'Glossary' },
        { href: '/contact', label: 'Contact Us' },
        { href: '/testimonials', label: 'Testimonials' },
      ]
    },
    {
      title: 'Company',
      links: [
        { href: '/careers', label: 'Careers' },
        { href: '/terms', label: 'Terms & Conditions' },
        { href: '/privacy', label: 'Privacy Policy' },
        { href: '/disclaimer', label: 'Disclaimer' },
      ]
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="font-display text-4xl font-bold mb-12">Sitemap</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {sections.map((section, idx) => (
              <div key={idx}>
                <h2 className="font-display text-2xl font-bold mb-4 text-accent">{section.title}</h2>
                <ul className="space-y-2">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <Link
                        href={link.href}
                        className="font-body text-foreground/70 hover:text-accent transition-colors hover:translate-x-1 duration-300 inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
