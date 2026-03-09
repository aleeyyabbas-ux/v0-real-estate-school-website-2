import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { CourseCard, ProjectCard } from '@/components/CardComponents'
import { coursesData } from '@/lib/coursesData'
import { projectsData } from '@/lib/projectsData'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('home')

export default function Home() {
  const featuredCourses = coursesData.slice(0, 3)

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section with Gold Accent Text */}
      <section className="relative w-full min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=600&fit=crop"
            alt="Hero background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 text-balance leading-tight">
            <span className="text-accent">Invest</span> in your future,<br/>
            <span className="text-accent">Starting building</span> today.
          </h1>
          <p className="font-body text-lg md:text-xl text-white/90 mb-10 max-w-3xl mx-auto text-balance leading-relaxed">
            Master the strategies that turn properties into profits. Learn from industry experts and join hundreds of successful real estate investors.
          </p>

          <a
            href="https://blackhaus.kajabi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body font-semibold hover:bg-accent/90 transition-all duration-300 inline-block shadow-lg hover:shadow-xl hover:scale-105"
          >
            Begin your journey today
          </a>
        </div>
      </section>

      {/* Self-Pacing Programs Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Self-Pacing Programs</h2>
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
              Explore All Programs <ArrowRight size={18} />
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {[
              {
                step: 1,
                title: "Mental Preparation",
                description: "Build the right mindset, habits, and confidence needed to succeed as a real estate investor"
              },
              {
                step: 2,
                title: "Market Analysis",
                description: "Learn to identify high-potential markets and neighborhoods with strong growth indicators"
              },
              {
                step: 3,
                title: "Property Evaluation",
                description: "Master the skills to analyze properties, calculate returns, and spot investment opportunities"
              },
              {
                step: 4,
                title: "Financing Strategy",
                description: "Understand financing options, leverage, and capital structuring for maximum ROI"
              },
              {
                step: 5,
                title: "Project Execution",
                description: "Execute deals from acquisition through construction with professional management techniques"
              },
              {
                step: 6,
                title: "Exit Strategy",
                description: "Maximize profits with strategic exit planning and timing your property sales perfectly"
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
                  <span className="font-display font-bold text-lg text-accent">{item.step}</span>
                </div>
                <h3 className="font-display font-bold text-base mb-2">{item.title}</h3>
                <p className="font-body text-xs text-foreground/70 leading-relaxed">{item.description}</p>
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
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Student Projects</h2>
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

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">What Our Students Say</h2>
            <p className="font-body text-base text-primary-foreground/80 max-w-2xl mx-auto">
              Join thousands of successful investors who've transformed their financial future
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah Johnson",
                role: "Real Estate Investor",
                testimonial: "Blackhaus University changed my approach to investing. The methodical approach and expert guidance helped me close my first deal within 3 months.",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Property Developer",
                testimonial: "The construction development course was incredibly detailed. I've already applied these strategies to my current project with amazing results.",
                rating: 5
              },
              {
                name: "Jessica Martinez",
                role: "Portfolio Manager",
                testimonial: "Outstanding education and support. The community aspect is what sets Blackhaus apart. I've built valuable partnerships through the platform.",
                rating: 5
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent text-lg">★</span>
                  ))}
                </div>
                <p className="font-body text-sm text-primary-foreground/90 mb-4 leading-relaxed">{testimonial.testimonial}</p>
                <div>
                  <p className="font-display font-semibold text-primary-foreground">{testimonial.name}</p>
                  <p className="font-body text-xs text-primary-foreground/70">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all"
            >
              Read All Success Stories <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Latest Insights</h2>
            <p className="font-body text-base text-foreground/70 max-w-2xl mx-auto">
              Stay updated with tips, strategies, and market insights from our expert team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: "Market Trends 2025: What Real Estate Investors Need to Know",
                category: "Market Analysis",
                excerpt: "Discover the top market trends and opportunities for real estate investors in 2025. Learn how to position your portfolio for success.",
                date: "Mar 5, 2025"
              },
              {
                title: "5 Essential Steps to Your First Investment Property",
                category: "Getting Started",
                excerpt: "New to real estate investing? Follow these five essential steps to secure your first investment property and build long-term wealth.",
                date: "Feb 28, 2025"
              },
              {
                title: "The Art of Negotiation in Real Estate Deals",
                category: "Strategy",
                excerpt: "Master negotiation techniques that professional investors use to close deals at better prices and maximize returns on their investments.",
                date: "Feb 21, 2025"
              }
            ].map((post, idx) => (
              <div key={idx} className="bg-card rounded-lg overflow-hidden border border-border/50 hover:border-accent/30 transition-all group cursor-pointer">
                <div className="p-6">
                  <span className="text-xs font-body font-semibold text-accent bg-accent/15 px-2 py-1 rounded-full inline-block mb-3">
                    {post.category}
                  </span>
                  <h3 className="font-display font-bold text-lg mb-2 group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="font-body text-sm text-foreground/70 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <p className="font-body text-xs text-foreground/50">{post.date}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-accent font-body font-semibold hover:gap-3 transition-all"
            >
              Read More Articles <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <div className="py-8 md:py-12"></div>

      <Footer />
    </div>
  )
}
