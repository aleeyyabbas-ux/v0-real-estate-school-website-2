'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { ArrowLeft, ArrowRight, MapPin, Calendar, TrendingUp } from 'lucide-react'
import { projectsData } from '@/lib/projectsData'

export default function ProjectDetail({ params }: { params: { id: string } }) {
  const project = useMemo(() => projectsData.find(p => p.id === params.id), [params.id])
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  if (!project) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold mb-2">Project Not Found</h1>
            <p className="font-body text-foreground/70 mb-6">This project could not be found.</p>
            <Link href="/projects" className="text-accent font-semibold hover:underline">
              Back to Projects
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const currentImage = project.image
  const projectIndex = projectsData.findIndex(p => p.id === project.id)
  const nextProject = projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : null
  const prevProject = projectIndex > 0 ? projectsData[projectIndex - 1] : null

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />

      {/* Hero Image Section */}
      <section className="relative w-full h-96 md:h-[600px] bg-black overflow-hidden">
        <Image
          src={currentImage}
          alt={project.propertyName}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        
        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-6 right-6 bg-accent text-accent-foreground px-4 py-2 rounded-lg font-display font-bold text-sm z-10">
            Featured Project
          </div>
        )}
      </section>

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <Link href="/projects" className="inline-flex items-center gap-2 text-accent hover:underline font-body font-semibold mb-12">
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Header */}
              <div>
                <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight">{project.propertyName}</h1>
                <div className="flex flex-wrap gap-6 text-foreground/70 font-body text-lg">
                  <div className="flex items-center gap-2">
                    <MapPin size={20} className="text-accent flex-shrink-0" />
                    <span>{project.street}<br/>{project.cityState}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={20} className="text-accent flex-shrink-0" />
                    <span>{project.acquisitionDate}</span>
                  </div>
                </div>
              </div>

              {/* Key Metrics Grid */}
              <section>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Investment Metrics</h2>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
                  <div className="bg-card rounded-xl p-8 border border-border/50 hover:border-accent/50 transition-colors">
                    <p className="font-body text-sm text-foreground/60 uppercase tracking-wider mb-3">Acquisition Price</p>
                    <p className="font-display text-3xl font-bold text-accent">${project.acquisitionPrice.toLocaleString()}</p>
                  </div>
                  <div className="bg-card rounded-xl p-8 border border-border/50 hover:border-accent/50 transition-colors">
                    <p className="font-body text-sm text-foreground/60 uppercase tracking-wider mb-3">Construction Cost</p>
                    <p className="font-display text-3xl font-bold text-accent">${project.constructionCost.toLocaleString()}</p>
                  </div>
                  <div className="bg-card rounded-xl p-8 border border-border/50 hover:border-accent/50 transition-colors">
                    <p className="font-body text-sm text-foreground/60 uppercase tracking-wider mb-3">Sale Price</p>
                    <p className="font-display text-3xl font-bold text-accent">${project.salePrice.toLocaleString()}</p>
                  </div>
                  <div className="bg-card rounded-xl p-8 border border-border/50 hover:border-accent/50 transition-colors">
                    <p className="font-body text-sm text-foreground/60 uppercase tracking-wider mb-3">Return on Investment</p>
                    <p className="font-display text-3xl font-bold text-accent flex items-center gap-2">
                      <TrendingUp size={24} />
                      {project.roi}%
                    </p>
                  </div>
                </div>
              </section>

              {/* The Strategy Section */}
              <section className="py-12 border-t border-border/50">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-12">The Strategy</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <div className="w-12 h-1 bg-red-500/60 rounded-full"></div>
                    <h3 className="font-display text-xl font-bold">The Challenge</h3>
                    <p className="font-body text-lg text-foreground/80 leading-relaxed">{project.problem}</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-1 bg-accent rounded-full"></div>
                    <h3 className="font-display text-xl font-bold">The Solution</h3>
                    <p className="font-body text-lg text-foreground/80 leading-relaxed">{project.solution}</p>
                  </div>
                </div>
              </section>

              {/* About the Investor */}
              <section className="py-12 border-t border-border/50">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">About the Investor</h2>
                <div className="bg-card rounded-xl p-8 md:p-12 border border-border/50">
                  <p className="font-body text-xl text-foreground/80 leading-relaxed">{project.studentBio}</p>
                </div>
              </section>

              {/* Project Timeline */}
              {project.timeline && (
                <section className="py-12 border-t border-border/50">
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-12">Project Timeline</h2>
                  <div className="space-y-8">
                    {project.timeline.map((event, idx) => (
                      <div key={idx} className="flex gap-8">
                        <div className="flex flex-col items-center">
                          <div className="w-4 h-4 rounded-full bg-accent"></div>
                          {idx !== project.timeline!.length - 1 && (
                            <div className="w-0.5 h-20 bg-border/50 my-4"></div>
                          )}
                        </div>
                        <div>
                          <p className="font-display font-bold text-lg text-accent mb-2">{event.date}</p>
                          <p className="font-body text-foreground/70 text-lg">{event.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                {/* Summary Card */}
                <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-xl p-8">
                  <h3 className="font-display text-2xl font-bold mb-8">Investment Summary</h3>
                  <div className="space-y-6">
                    <div>
                      <p className="font-body text-xs uppercase tracking-wider text-primary-foreground/70 mb-2">Total Invested</p>
                      <p className="font-display text-3xl font-bold">
                        ${(project.acquisitionPrice + project.constructionCost).toLocaleString()}
                      </p>
                    </div>
                    <div className="pt-6 border-t border-primary-foreground/20">
                      <p className="font-body text-xs uppercase tracking-wider text-primary-foreground/70 mb-2">Profit Generated</p>
                      <p className="font-display text-3xl font-bold">
                        ${(project.salePrice - project.acquisitionPrice - project.constructionCost).toLocaleString()}
                      </p>
                    </div>
                    <div className="pt-6 border-t border-primary-foreground/20">
                      <p className="font-body text-xs uppercase tracking-wider text-primary-foreground/70 mb-2">ROI Achieved</p>
                      <p className="font-display text-3xl font-bold flex items-center gap-2">
                        <TrendingUp />
                        {project.roi}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA Card */}
                <a
                  href="/academy"
                  className="block bg-accent text-accent-foreground rounded-xl p-8 hover:shadow-lg transition-shadow"
                >
                  <p className="font-display text-xl font-bold mb-3">Ready to Build Wealth?</p>
                  <p className="font-body mb-6 text-sm">Learn the investment strategies behind this success</p>
                  <span className="inline-flex items-center gap-2 font-semibold">
                    Explore Academy
                    <ArrowRight size={16} />
                  </span>
                </a>

                {/* Student Card */}
                <div className="bg-card rounded-xl p-6 border border-border/50">
                  <h4 className="font-display font-bold mb-2">{project.studentName}</h4>
                  <p className="font-body text-sm text-foreground/70">BlackHaus Academy Student</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        {(prevProject || nextProject) && (
          <section className="py-20 md:py-24 bg-card border-t border-border/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">Explore More Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {prevProject && (
                  <Link href={`/projects/${prevProject.id}`} className="group">
                    <div className="relative h-72 rounded-xl overflow-hidden mb-6">
                      <Image
                        src={prevProject.image}
                        alt={prevProject.propertyName}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-body text-sm text-foreground/60 flex items-center gap-2">
                        <ArrowLeft size={14} />
                        Previous Project
                      </p>
                      <p className="font-display text-xl font-bold group-hover:text-accent transition-colors">{prevProject.propertyName}</p>
                      <p className="font-body text-sm text-foreground/70">{prevProject.cityState}</p>
                    </div>
                  </Link>
                )}
                {nextProject && (
                  <Link href={`/projects/${nextProject.id}`} className="group">
                    <div className="relative h-72 rounded-xl overflow-hidden mb-6">
                      <Image
                        src={nextProject.image}
                        alt={nextProject.propertyName}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-body text-sm text-foreground/60 flex items-center gap-2 justify-end">
                        Next Project
                        <ArrowRight size={14} />
                      </p>
                      <p className="font-display text-xl font-bold group-hover:text-accent transition-colors text-right">{nextProject.propertyName}</p>
                      <p className="font-body text-sm text-foreground/70 text-right">{nextProject.cityState}</p>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="py-20 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Ready to Create Your Success Story?</h2>
            <p className="font-body text-lg text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
              {project.studentName} transformed their financial future using these strategies. You can too. Join our academy and start your real estate investment journey today.
            </p>
            <a
              href="/academy"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-display font-bold hover:bg-secondary transition-colors"
            >
              Explore Programs
              <ArrowRight size={20} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
