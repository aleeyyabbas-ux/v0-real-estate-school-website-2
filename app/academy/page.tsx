import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { CourseCard } from '@/components/CardComponents'
import { coursesData } from '@/lib/coursesData'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('academy')

export default function Academy() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-balance">
            Blackhaus Academy
          </h1>
          <p className="font-body text-base md:text-lg text-primary-foreground/90 max-w-2xl mb-6">
            Comprehensive real estate education from beginner fundamentals to advanced development strategies.
          </p>
          <a
            href="https://blackhaus.kajabi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-semibold hover:bg-secondary transition-colors inline-block text-sm"
          >
            Start Learning Today
          </a>
        </div>
      </section>

      <main className="flex-1">
      </main>

      <Footer />
    </div>
  )
}
