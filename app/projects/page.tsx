'use client'

import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { ProjectCard } from '@/components/CardComponents'
import { projectsData } from '@/lib/projectsData'
import Image from 'next/image'

export default function Projects() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-balance">
            Student Success Stories
          </h1>
          <p className="font-body text-base md:text-lg text-primary-foreground/90 max-w-2xl">
            Real students. Real projects. Real returns. See what&apos;s possible when you have the right education and
            determination.
          </p>
        </div>
      </section>

      <main className="flex-1">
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

        {/* Project Details - Featured Project */}
        <section className="py-12 md:py-16 bg-card">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Featured Project</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="relative w-full aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg overflow-hidden mb-4">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl mb-3">🏢</div>
                      <p className="text-foreground/60 font-body text-sm">Riverside Luxury Condominiums</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold mb-3">Riverside Luxury Condominiums</h3>

                <div className="space-y-3 mb-6 font-body text-foreground/70 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Project Overview</p>
                    <p>
                      A 120-unit luxury condominium development in Austin, Texas featuring high-end finishes and premium
                      amenities in a prime waterfront location. This project demonstrates how to capitalize on market demand
                      for luxury residences in high-growth markets.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <p className="font-semibold text-foreground mb-2">Key Metrics</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-muted-foreground text-xs">Investment Return</p>
                        <p className="font-display font-bold text-xl text-accent">32%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-xs">Location</p>
                        <p className="font-display font-bold text-base">Austin, TX</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-sm">Units</p>
                        <p className="font-display font-bold text-2xl">120</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground text-sm">Completion</p>
                        <p className="font-display font-bold text-lg">2024</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="font-semibold text-foreground mb-2">Developer</p>
                    <p>Marcus Johnson, Blackhaus University Student</p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="font-semibold text-foreground mb-2">Key Learnings</p>
                    <ul className="space-y-2">
                      <li>• Market timing and location selection are critical</li>
                      <li>• Strong financing partnerships enable larger projects</li>
                      <li>• Quality design and amenities justify premium pricing</li>
                      <li>• Professional team assembly is essential for success</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Categories */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Project Categories</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Residential",
                  count: "2 Projects",
                  description: "Single-family and multi-unit residential developments",
                  icon: "🏘️",
                },
                {
                  title: "Commercial",
                  count: "2 Projects",
                  description: "Office, retail, and mixed-use developments",
                  icon: "🏢",
                },
                {
                  title: "Mixed-Use",
                  count: "2 Projects",
                  description: "Integrated residential, commercial, and retail spaces",
                  icon: "🌆",
                },
              ].map((category, idx) => (
                <div key={idx} className="bg-card rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
                  <div className="text-5xl mb-4">{category.icon}</div>
                  <h3 className="font-display text-2xl font-bold mb-2">{category.title}</h3>
                  <p className="text-accent font-body font-semibold mb-3">{category.count}</p>
                  <p className="font-body text-foreground/70">{category.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Market Breakdown */}
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Geographic Distribution</h2>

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
