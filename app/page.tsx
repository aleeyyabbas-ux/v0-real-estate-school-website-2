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

      {/* Hero Section with Background Image */}
      <section className="relative w-full min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <Image
          src="/images/hero-property.jpg"
          alt="Luxury investment property"
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse delay-700"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 text-balance leading-tight animate-in fade-in slide-in-from-top-8 duration-700 fill-mode-both" style={{ animationDelay: '100ms' }}>
            <span className="text-accent">Invest</span> in your future,<br/>
            start <span className="text-accent">Building</span> today.
          </h1>
          
          <p className="font-body text-lg md:text-xl text-white/90 mb-12 max-w-3xl mx-auto text-balance leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both" style={{ animationDelay: '200ms' }}>
            Master the 5-steps of methodology trusted by successful real estate investors. Learn from industry experts and join a thriving community across North America.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both" style={{ animationDelay: '300ms' }}>
            <a
              href="https://blackhaus.kajabi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body font-semibold hover:bg-secondary hover:shadow-xl hover:scale-105 transition-all duration-300 inline-block shadow-lg"
            >
              Begin Your Journey Today!
            </a>
          </div>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 place-items-center">
            {[
              {
                step: 1,
                title: "Mental Preparation",
                description: "Build the right mindset, habits, and confidence needed to succeed as a real estate investor"
              },
              {
                step: 2,
                title: "Financing Strategy",
                description: "Understand financing options, leverage, and capital structuring for maximum ROI"
              },
              {
                step: 3,
                title: "Property Evaluation",
                description: "Master the skills to analyze properties, calculate returns, and spot investment opportunities"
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

      {/* Student Success Stories */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Student Projects</h2>
            <p className="font-body text-base text-foreground/70 max-w-2xl mx-auto">
              Real Students. Real Properties. Real Success Stories.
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
            <div className="rounded-lg overflow-hidden shadow-lg">
              <div className="relative w-full h-96 bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Your Real Estate Success Starts Here"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Your Instructors */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Meet Your Instructors</h2>
            <p className="font-body text-base text-foreground/70 max-w-2xl mx-auto">
              Learn from industry veterans who have built successful real estate portfolios
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: "Marcus Williams",
                title: "Senior Real Estate Instructor",
                image: "/images/instructor-1.jpg",
                bio: "With over 15 years in real estate development and $50M+ in successful deals, Marcus brings hands-on expertise to every lesson.",
                expertise: ["Fix & Flip", "Commercial Development", "Portfolio Strategy"]
              },
              {
                name: "Elena Rodriguez",
                title: "Investment Strategy Director",
                image: "/images/instructor-2.jpg",
                bio: "Former Wall Street analyst turned real estate investor, Elena specializes in market analysis and financial modeling for optimal returns.",
                expertise: ["Market Analysis", "Financing", "Risk Management"]
              }
            ].map((instructor, idx) => (
              <div key={idx} className="bg-card rounded-xl p-8 border border-border/50 hover:border-accent/30 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 border-accent/30 group-hover:border-accent transition-colors duration-300">
                    <Image src={instructor.image} alt={instructor.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-xl mb-1 group-hover:text-accent transition-colors">{instructor.name}</h3>
                    <p className="font-body text-sm text-accent mb-3">{instructor.title}</p>
                    <p className="font-body text-sm text-foreground/70 mb-4 leading-relaxed">{instructor.bio}</p>
                    <div className="flex flex-wrap gap-2">
                      {instructor.expertise.map((skill, i) => (
                        <span key={i} className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full font-semibold">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold">What Our Students Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah Johnson",
                role: "Real Estate Investor",
                image: "/images/student-sarah.jpg",
                testimonial: "Blackhaus University changed my approach to investing. The methodical approach and expert guidance helped me close my first deal within 3 months.",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Property Developer",
                image: "/images/student-michael.jpg",
                testimonial: "The construction development course was incredibly detailed. I've already applied these strategies to my current project with amazing results.",
                rating: 5
              },
              {
                name: "Jessica Martinez",
                role: "Portfolio Manager",
                image: "/images/student-jessica.jpg",
                testimonial: "Outstanding education and support. The community aspect is what sets Blackhaus apart. I've built valuable partnerships through the platform.",
                rating: 5
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/20 hover:border-accent/40 hover:bg-primary-foreground/15 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent text-lg">★</span>
                  ))}
                </div>
                <p className="font-body text-sm text-primary-foreground/90 mb-6 leading-relaxed">{testimonial.testimonial}</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-accent/50">
                    <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-primary-foreground">{testimonial.name}</p>
                    <p className="font-body text-xs text-primary-foreground/70">{testimonial.role}</p>
                  </div>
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
                date: "Mar 5, 2025",
                slug: "real-estate-market-trends-2024"
              },
              {
                title: "5 Essential Steps to Your First Investment Property",
                category: "Getting Started",
                excerpt: "New to real estate investing? Follow these five essential steps to secure your first investment property and build long-term wealth.",
                date: "Feb 28, 2025",
                slug: "new-construction-development-guide"
              },
              {
                title: "The Art of Negotiation in Real Estate Deals",
                category: "Strategy",
                excerpt: "Master negotiation techniques that professional investors use to close deals at better prices and maximize returns on their investments.",
                date: "Feb 21, 2025",
                slug: "financing-strategies-real-estate"
              }
            ].map((post, idx) => (
              <Link key={idx} href={`/blog#${post.slug}`} className="block">
                <div className="bg-card rounded-lg overflow-hidden border border-border/50 hover:border-accent/30 transition-all group cursor-pointer h-full">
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
              </Link>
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

      <div className="py-2 md:py-4"></div>

      <Footer />
    </div>
  )
}
