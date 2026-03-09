'use client'

import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { HeroSection } from '@/components/SectionComponents'
import { CourseCard, ProjectCard } from '@/components/CardComponents'
import { coursesData } from '@/lib/coursesData'
import { projectsData } from '@/lib/projectsData'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function Home() {
  const featuredCourses = coursesData.slice(0, 3)

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <HeroSection
        title="Build Wealth Through Real Estate"
        subtitle="Master the strategies that turn properties into profits. Learn from industry experts and join hundreds of successful real estate investors."
        cta1Text="Start Learning Today"
        cta1Href="https://blackhaus.kajabi.com"
        cta2Text="View Our Self-Pacing Programs"
        cta2Href="/academy"
        backgroundImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=600&fit=crop"
      />

      {/* Our Self-Pacing Programs Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Our Self-Pacing Programs</h2>
            <p className="font-body text-base text-foreground/70 max-w-2xl mx-auto">
              Choose the self-pacing program that fits your real estate investing goals and experience level
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} {...course} isMasteryBundle={course.id === 6} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/academy"
              className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all"
            >
              Explore All Courses <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Our Proven Methodology</h2>
            <p className="font-body text-base text-foreground/70 max-w-2xl mx-auto">
              We'll guide you through every step of your real estate investing journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              {
                step: 1,
                title: "Market Analysis",
                description: "Learn to identify high-potential markets and neighborhoods with strong growth indicators"
              },
              {
                step: 2,
                title: "Property Evaluation",
                description: "Master the skills to analyze properties, calculate returns, and spot investment opportunities"
              },
              {
                step: 3,
                title: "Financing Strategy",
                description: "Understand financing options, leverage, and capital structuring for maximum ROI"
              },
              {
                step: 4,
                title: "Project Execution",
                description: "Execute deals from acquisition through construction with professional management techniques"
              },
              {
                step: 5,
                title: "Exit Strategy",
                description: "Maximize profits with strategic exit planning and timing your property sales perfectly"
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <span className="font-display font-bold text-xl text-accent">{item.step}</span>
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                <p className="font-body text-sm text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="font-display text-4xl md:text-5xl font-bold mb-2 text-accent">500+</div>
              <p className="font-body text-lg">Successful Investors</p>
            </div>
            <div>
              <div className="font-display text-4xl md:text-5xl font-bold mb-2 text-accent">$250M+</div>
              <p className="font-body text-lg">Total Project Value</p>
            </div>
            <div>
              <div className="font-display text-4xl md:text-5xl font-bold mb-2 text-accent">32%</div>
              <p className="font-body text-lg">Average ROI</p>
            </div>
          </div>
        </div>
      </section>

      {/* Student Success Stories */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Past and Current Student Projects</h2>
            <p className="font-body text-base text-foreground/70 max-w-2xl mx-auto">
              Real students. Real properties. Real success stories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {projectsData.slice(0, 3).map(project => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all"
            >
              View All Success Stories <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Blackhaus */}
      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Why Choose Blackhaus University?</h2>
              <div className="space-y-4">
                {[
                  "Learn from real estate professionals with millions in successful deals",
                  "Access proven strategies that have generated consistent returns",
                  "Join a community of active investors and developers",
                  "Get personalized guidance for your specific investing goals",
                  "Scale from single-family homes to large commercial projects"
                ].map((benefit, idx) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <p className="font-body text-foreground">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center text-foreground/50">
                <div className="text-6xl mb-2">🏠</div>
                <p className="font-body">Your Real Estate Success Starts Here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Real Estate Empire?</h2>
          <p className="font-body text-base md:text-lg mb-8 max-w-2xl mx-auto text-primary-foreground/90">
            Join thousands of students who are already building wealth through strategic real estate investing with Blackhaus University.
          </p>
          <a
            href="https://blackhaus.kajabi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body font-semibold hover:bg-secondary transition-colors inline-block text-lg"
          >
            Enroll Now
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
