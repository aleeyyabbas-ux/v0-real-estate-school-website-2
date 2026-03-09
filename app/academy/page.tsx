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
        {/* Curriculum Overview */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Our Curriculum</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="font-display text-xl font-bold mb-3">🎓 For Beginners</h3>
                <p className="font-body text-sm text-foreground/70 mb-3">
                  Start from the ground up. Learn real estate investing fundamentals, market analysis, and property evaluation.
                </p>
                <ul className="space-y-1 font-body text-sm text-foreground/70">
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span> Real Estate 101
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span> Market Analysis Basics
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span> Property Management 101
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold mb-3">📈 For Intermediate Investors</h3>
                <p className="font-body text-sm text-foreground/70 mb-3">
                  Ready to scale? Learn advanced strategies, market analysis, financing options, and deal structures.
                </p>
                <ul className="space-y-1 font-body text-sm text-foreground/70">
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span> Advanced Investment Strategies
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span> Financing & Capital Strategy
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span> New Construction Development
                  </li>
                </ul>
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-card rounded-lg p-6 md:p-8 border border-border">
              <h3 className="font-display text-xl font-bold mb-6 text-center">What Students Say</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    name: "Marcus Johnson",
                    quote:
                      "The courses at Blackhaus transformed my understanding of real estate. I went from zero to completing a $50M development.",
                    role: "Developer",
                  },
                  {
                    name: "Sarah Chen",
                    quote:
                      "The mentorship and community alone are worth the investment. I&apos;ve made connections that led to multiple partnerships.",
                    role: "Investor",
                  },
                  {
                    name: "James Rodriguez",
                    quote:
                      "Finally, real estate education that doesn&apos;t oversell and actually delivers practical strategies I can use immediately.",
                    role: "Entrepreneur",
                  },
                ].map((testimonial, idx) => (
                  <div key={idx} className="bg-background rounded-lg p-4">
                    <p className="font-body text-sm text-foreground/70 mb-3 italic">"{testimonial.quote}"</p>
                    <p className="font-body font-semibold text-sm">{testimonial.name}</p>
                    <p className="font-body text-accent text-xs">{testimonial.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* All Courses */}
        <section className="py-12 md:py-16 bg-card">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">All Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coursesData.map(course => (
                <CourseCard key={course.id} {...course} isMasteryBundle={course.id === 6} />
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">How It Works</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: "1",
                  title: "Enroll",
                  description: "Choose a course and get instant access to all materials and resources.",
                },
                {
                  step: "2",
                  title: "Learn",
                  description: "Study at your own pace with video lessons, case studies, and financial models.",
                },
                {
                  step: "3",
                  title: "Connect",
                  description: "Join our community forums and attend group coaching calls with instructors.",
                },
                {
                  step: "4",
                  title: "Execute",
                  description: "Implement your strategies and build wealth through real estate investments.",
                },
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-14 h-14 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-display text-lg font-bold mx-auto mb-3">
                    {item.step}
                  </div>
                  <h3 className="font-display text-base font-bold mb-2">{item.title}</h3>
                  <p className="font-body text-xs text-foreground/70">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enrollment Options */}
        <section className="py-12 md:py-16 bg-card">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">Choose Your Path</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "Individual Course",
                  price: "$297",
                  features: [
                    "One course access",
                    "Lifetime access",
                    "Video lessons",
                    "Case studies & models",
                  ],
                },
                {
                  name: "All-Access Pass",
                  price: "$1,997",
                  popular: true,
                  features: [
                    "All 6 courses",
                    "Lifetime access",
                    "Community forum",
                    "Monthly group calls",
                    "Email support",
                    "Bonus resources",
                  ],
                },
                {
                  name: "VIP Mentorship",
                  price: "Custom",
                  features: [
                    "Everything in All-Access",
                    "1-on-1 coaching",
                    "Project review",
                    "Direct mentor access",
                    "Exclusive networking events",
                  ],
                },
              ].map((option, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg p-8 ${
                    option.popular ? 'bg-primary text-primary-foreground border-2 border-accent' : 'bg-background border border-border'
                  }`}
                >
                  {option.popular && (
                    <div className="bg-accent text-accent-foreground px-4 py-1 rounded-full inline-block font-body text-xs font-semibold mb-4">
                      Most Popular
                    </div>
                  )}
                  <h3 className="font-display text-2xl font-bold mb-2">{option.name}</h3>
                  <div className="font-display text-4xl font-bold mb-6">{option.price}</div>
                  <ul className="space-y-3 mb-8 font-body text-sm">
                    {option.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2">
                        <span>✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://blackhausuniversity.kajabi.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full block text-center py-3 rounded-lg font-body font-semibold transition-colors ${
                      option.popular
                        ? 'bg-accent text-accent-foreground hover:bg-secondary'
                        : 'bg-accent text-accent-foreground hover:bg-secondary'
                    }`}
                  >
                    Enroll Now
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
