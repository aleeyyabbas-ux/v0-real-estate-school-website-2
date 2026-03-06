'use client'

import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { HeroSection, StatsSection, FeatureSection } from '@/components/SectionComponents'
import { CourseCard, ProjectCard } from '@/components/CardComponents'
import { coursesData } from '@/lib/coursesData'
import { projectsData } from '@/lib/projectsData'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  const featuredCourses = coursesData.slice(0, 3)

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="Master Real Estate Investing & New Construction"
        subtitle="Learn from industry experts and transform your financial future. Build wealth through strategic real estate development and investments."
        cta1Text="Start Learning Today"
        cta1Href="https://blackhaus.kajabi.com"
        cta2Text="Explore Courses"
        cta2Href="/academy"
        backgroundImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=600&fit=crop"
      />

      {/* Stats Section */}
      <StatsSection />

      {/* Featured Courses Section */}
      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-4xl font-bold mb-2">Popular Courses</h2>
              <p className="font-body text-base text-foreground/70">
                Start your journey with our most popular programs
              </p>
            </div>
            <Link
              href="/academy"
              className="hidden md:flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all text-sm"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>

          <div className="md:hidden text-center">
            <Link
              href="/academy"
              className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all text-sm"
            >
              View All Courses <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <FeatureSection />

      {/* Featured Projects Preview */}
      <section className="py-12 md:py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-4xl font-bold mb-2">Past and Current Student Projects</h2>
              <p className="font-body text-base text-foreground/70">
                Real students, real properties, real results.
              </p>
            </div>
            <Link
              href="/projects"
              className="hidden md:flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all text-sm"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.slice(0, 3).map(project => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>

          <div className="md:hidden text-center mt-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all text-sm"
            >
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl md:text-4xl font-bold mb-4">Ready to Transform Your Financial Future?</h2>
          <p className="font-body text-base mb-6 max-w-2xl mx-auto text-primary-foreground/90">
            Join thousands of students who have already started their real estate investing journey with Blackhaus University.
          </p>
          <a
            href="https://blackhaus.kajabi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-semibold hover:bg-secondary transition-colors inline-block"
          >
            Enroll Now
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
