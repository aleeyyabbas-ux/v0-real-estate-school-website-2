import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { ProjectCard } from '@/components/CardComponents'
import { projectsData } from '@/lib/projectsData'
import { Breadcrumb } from '@/components/Breadcrumb'
import Image from 'next/image'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('projects')

export default function Projects() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Student Projects' }]} />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-balance">
            Student Projects
          </h1>
          <p className="font-body text-base md:text-lg text-primary-foreground/90 max-w-2xl">
            Real students. Real properties. Real results. See what our alumni have accomplished.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* Welcome & Signup Section */}
        <section className="py-16 md:py-20 bg-card border-b border-border/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Welcome to Our Community</h2>
              <p className="font-body text-base text-foreground/70 mb-6">
                Inspired by what you see? The students whose projects are showcased here all started as beginners with a desire 
                to build wealth through real estate. You can do the same.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://blackhausuniversity.kajabi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-semibold hover:bg-secondary transition-colors inline-block"
                >
                  Join Our Academy
                </a>
                <a
                  href="/academy"
                  className="border border-accent text-accent px-6 py-3 rounded-lg font-body font-semibold hover:bg-accent/10 transition-colors inline-block"
                >
                  View Our Programs
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Grid */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {projectsData.map(project => (
                <div key={project.id} className="group">
                  <ProjectCard {...project} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Categories */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">Our Success</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  stat: "120+",
                  label: "Properties Developed",
                },
                {
                  stat: "$500M+",
                  label: "In Total Project Value",
                },
                {
                  stat: "32%",
                  label: "Average ROI",
                },
              ].map((item, idx) => (
                <div key={idx} className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-shadow border border-border/50">
                  <div className="font-display text-3xl font-bold text-accent mb-2">{item.stat}</div>
                  <p className="font-body text-sm text-foreground/70">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Market Breakdown */}
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Student Demographics</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { city: "Austin, TX", projects: 2, status: "Active & Sold" },
                { city: "Denver, CO", projects: 1, status: "In Development" },
                { city: "Dallas, TX", projects: 1, status: "In Development" },
                { city: "Houston, TX", projects: 1, status: "In Development" },
                { city: "Phoenix, AZ", projects: 1, status: "Leasing" },
                { city: "Miami, FL", projects: 1, status: "Pre-Sales" },
              ].map((market, idx) => (
                <div key={idx} className="bg-background rounded-lg p-6 border border-border">
                  <h3 className="font-display text-xl font-bold mb-2">{market.city}</h3>
                  <p className="text-accent font-body font-semibold mb-2">{market.projects} Project(s)</p>
                  <p className="font-body text-sm text-foreground/70">{market.status}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Portfolio Highlights</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { metric: "6", label: "Projects" },
                { metric: "$1.5B+", label: "Total Value" },
                { metric: "32%", label: "Avg ROI" },
                { metric: "850+", label: "Units/Spaces" },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="font-display text-5xl font-bold text-accent mb-2">{stat.metric}</div>
                  <p className="font-body text-primary-foreground/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Ready to Create Your Success Story?</h2>
            <p className="font-body text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
              These students started where you are now. With the right education and support, your projects could be featured
              here.
            </p>
            <a
              href="https://blackhausuniversity.kajabi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body font-semibold hover:bg-secondary transition-colors inline-block"
            >
              Enroll Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
