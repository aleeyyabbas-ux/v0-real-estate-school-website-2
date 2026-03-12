import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { ProjectsListing } from '@/components/ProjectsListing'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Student Projects | BlackHaus University',
    description: 'Explore real estate success stories from our students. Browse completed projects showcasing investment strategies, returns, and transformations.',
    keywords: 'real estate projects, student success, property investments, case studies',
  }
}

export default function Projects() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
              Real Students.<br/>Real Results.
            </h1>
            <p className="font-body text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-xl leading-relaxed">
              Discover how our alumni transformed their financial futures through strategic real estate investments. Each project represents dedication, education, and execution.
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* Projects Gallery */}
        <ProjectsListing />

        {/* Portfolio Stats */}
        <section className="py-20 md:py-28 bg-card border-t border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { number: '120+', label: 'Properties Developed' },
                { number: '$500M+', label: 'Total Project Value' },
                { number: '32%', label: 'Average ROI' },
                { number: '850+', label: 'Units Developed' }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="font-display text-4xl md:text-5xl font-bold text-accent mb-3">{stat.number}</div>
                  <p className="font-body text-foreground/70 text-sm uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Ready to Build Your Success Story?</h2>
            <p className="font-body text-lg text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
              Every project you see here started with education and determination. Join our academy to learn the strategies that built these outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/academy"
                className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body font-semibold hover:bg-secondary transition-colors inline-block"
              >
                Explore Programs
              </a>
              <a
                href="https://blackhausuniversity.kajabi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-accent text-accent px-8 py-4 rounded-lg font-body font-semibold hover:bg-accent/10 transition-colors inline-block"
              >
                Enroll Now
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
