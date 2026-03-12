import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { CourseCard } from '@/components/CardComponents'
import { coursesData } from '@/lib/coursesData'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Users, TrendingUp, Award, ChevronDown } from 'lucide-react'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'
import Image from 'next/image'

export const metadata: Metadata = generatePageMetadata('academy')

export default function Academy() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section - Side by Side Layout */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary via-primary to-primary/95 text-primary-foreground overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="order-2 lg:order-1">
              <div className="inline-block mb-4">
                <span className="bg-accent/20 text-accent px-4 py-2 rounded-full text-xs font-semibold">
                  Trusted by 5000+ Real Estate Investors
                </span>
              </div>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance">
                Master Real Estate Investing
              </h1>
              <p className="font-body text-base md:text-lg text-primary-foreground/90 mb-8 max-w-xl leading-relaxed">
                From mental preparation to exit strategy. Learn the complete methodology trusted by successful investors across North America.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://blackhaus.kajabi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-all hover:scale-105 inline-block text-center"
                >
                  Start Your Learning Path
                </a>
                <Link
                  href="#courses"
                  className="border border-accent text-accent px-8 py-3 rounded-lg font-semibold hover:bg-accent/10 transition-all inline-block text-center"
                >
                  Browse Courses
                </Link>
              </div>
              <div className="flex gap-6 mt-8 pt-8 border-t border-primary-foreground/20">
                {[
                  { stat: '5000+', label: 'Students' },
                  { stat: '$2.5B+', label: 'Projects' },
                  { stat: '45+', label: 'Communities' }
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="font-display text-2xl md:text-3xl font-bold text-accent">{item.stat}</div>
                    <div className="font-body text-xs md:text-sm text-primary-foreground/80">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual */}
            <div className="order-1 lg:order-2 relative h-96 md:h-full min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl blur-3xl" />
              <div className="relative bg-gradient-to-br from-accent/30 to-accent/10 rounded-2xl p-8 backdrop-blur-sm border border-accent/20 flex flex-col justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <span className="text-sm font-semibold">6-Step Proven Methodology</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <span className="text-sm font-semibold">Lifetime Access to All Courses</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <span className="text-sm font-semibold">Expert Instructor Support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <span className="text-sm font-semibold">Active Student Community</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <span className="text-sm font-semibold">Real-World Case Studies</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* All Courses Section */}
        <section id="courses" className="py-16 md:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">All Courses</h2>
              <p className="font-body text-base text-foreground/70 max-w-2xl mx-auto">
                From fundamentals to mastery - everything you need to succeed
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coursesData.map(course => (
                <CourseCard key={course.id} {...course} isMasteryBundle={course.id === 6} />
              ))}
            </div>
          </div>
        </section>

        {/* Coaching & Mentoring Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Coaching & Mentoring</h2>
              <p className="font-body text-base text-foreground/70 max-w-2xl mx-auto">
                Accelerate your success with personalized guidance from industry experts
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'The BlackHaus Collective',
                  subtitle: 'The Premier Digital Community Investment: $2,499.99',
                  price: '$2,499.99',
                  description: 'Ideal For: Emerging developers and contractors looking to establish a solid foundation through expert resources and peer networking.',
                  features: [
                    'The Mastery Bundle: Unrestricted access to our flagship digital training library, covering the essential pillars of the trade',
                    'Monthly Mentor Intensives: Join interactive, live-streamed sessions with industry veterans to stay ahead of market shifts',
                    'Exclusive Tech Incentives: Member-only preferred pricing for the BlackHaus Master Builder and Material Estimator mobile apps (12-month discount)',
                    'The Collective Network: Entry into our private ecosystem of like-minded professionals for collaboration and insight-sharing'
                  ]
                },
                {
                  title: 'The BlackHaus Studio',
                  subtitle: 'Advanced Strategic Oversight Investment: $14,999.99',
                  price: '$14,999.99',
                  description: 'Ideal For: Active builders and investors who require consistent project validation, deal auditing, and expert instructional support.',
                  features: [
                    'Complete Collective Integration: Includes full access to the Mastery Bundle and all community features',
                    'Bi-Weekly Interactive Labs: High-impact live sessions focused on real-world problem solving and technical refinement',
                    'Bi-Monthly Virtual Walkthroughs: Go "boots on the ground" via Zoom for detailed project tours and structural deep-dives',
                    'Elite Deal Analysis: Submit your prospective deals for professional audit and feedback to mitigate risk and maximize ROI',
                    'Senior Faculty Support: Direct email access to our Senior Instructors for time-sensitive technical queries',
                    'Strategic Portfolio Review: Dedicated sessions to ensure your project selection aligns with long-term wealth objectives'
                  ]
                },
                {
                  title: 'The BlackHaus Cornerstone',
                  subtitle: 'Bespoke 1-on-1 Partnership Investment: $39,999.99+',
                  price: '$39,999.99+',
                  description: 'Ideal For: High-stakes developers who demand a "concierge" level of mentorship, prioritizing precision, risk management, and direct access to the board.',
                  features: [
                    'Total Ecosystem Mastery: Full, unrestricted access to every resource in the Collective and Studio tiers',
                    'Dedicated Senior Mentorship: You are assigned a dedicated Senior Instructor to act as a strategic partner for your business',
                    'Private Bi-Weekly Strategy Calls: 1-on-1 private coaching focused exclusively on your specific portfolio, bottlenecks, and scaling',
                    'The "Bucks to Bricks" Curriculum: Full access to our most advanced specialized training series',
                    'The Board Room Advantage: Weekly strategy meetings with the full collective of BlackHaus Senior Instructors',
                    'Concierge Project Oversight: Expert pre- and post-inspection walkthroughs with project-specific guidance at every critical milestone',
                    'Full Tech Suite Access: Complimentary, full-featured access to the BlackHaus Master Builder and Material Estimator mobile apps for 12 months'
                  ],
                  featured: true
                }
              ].map((program, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl p-8 transition-all border ${
                    program.featured
                      ? 'bg-gradient-to-br from-accent to-accent/90 text-accent-foreground border-accent shadow-xl md:scale-105'
                      : 'bg-background border-border/50 hover:border-accent/30'
                  }`}
                >
                  <h3 className="font-display text-2xl font-bold mb-1">{program.title}</h3>
                  {program.subtitle && (
                    <p className={`font-body text-sm mb-3 ${program.featured ? 'text-accent-foreground/80' : 'text-foreground/60'}`}>
                      {program.subtitle}
                    </p>
                  )}
                  <div className="mb-3">
                    <div className={`font-display text-4xl font-bold ${program.featured ? 'text-accent-foreground' : 'text-accent'}`}>
                      {program.price}
                    </div>
                  </div>
                  <p className={`font-body text-sm mb-8 ${program.featured ? 'text-accent-foreground/90' : 'text-foreground/70'}`}>
                    {program.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {program.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-3 font-body text-sm">
                        <CheckCircle
                          size={18}
                          className={`flex-shrink-0 mt-0.5 ${program.featured ? 'text-accent-foreground' : 'text-accent'}`}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="https://blackhaus.kajabi.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full block text-center py-3 rounded-lg font-semibold transition-all duration-200 ${
                      program.featured
                        ? 'bg-accent-foreground text-accent hover:bg-accent-foreground/90 hover:shadow-lg'
                        : 'border border-accent text-accent hover:bg-accent/10'
                    }`}
                  >
                    Get Started
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Blackhaus Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Why Choose Blackhaus Academy?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { icon: Award, title: 'Expert Instructors', description: 'Learn from seasoned professionals with decades of real estate experience' },
                { icon: Users, title: 'Active Community', description: 'Connect with thousands of like-minded investors across North America' },
                { icon: TrendingUp, title: 'Proven Results', description: 'Students have closed deals totaling over $2.5 billion in value' },
                { icon: CheckCircle, title: 'Lifetime Access', description: 'Enroll once and access updated content forever' }
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="text-center">
                    <div className="w-14 h-14 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="text-accent" size={24} />
                    </div>
                    <h3 className="font-display font-bold mb-2">{item.title}</h3>
                    <p className="font-body text-sm text-foreground/70">{item.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: 'Do I get lifetime access to the courses?',
                  a: 'Yes! With any course purchase, you get lifetime access to all video lessons, materials, and updates. Continue learning at your own pace whenever you want.'
                },
                {
                  q: 'What if I have questions while learning?',
                  a: 'We provide email support for all students. All-Access members also get access to our community forum and monthly group coaching calls with instructors.'
                },
                {
                  q: 'Can I get a refund if I\'m not satisfied?',
                  a: 'We offer a 14-day money-back guarantee on all course purchases. If you\'re not satisfied, simply let us know and we\'ll refund your full investment.'
                },
                {
                  q: 'Do I need prior real estate experience?',
                  a: 'Not at all! Our Beginner Path is designed for students with zero real estate experience. We teach everything from the fundamentals up.'
                },
                {
                  q: 'How long does it take to complete a course?',
                  a: 'Course completion times vary based on your pace. Most students complete individual courses in 4-8 weeks. However, with lifetime access, there\'s no time pressure.'
                },
                {
                  q: 'What\'s the difference between All-Access and VIP Mentorship?',
                  a: 'VIP Mentorship includes everything in All-Access plus personalized 1-on-1 coaching from our experts, detailed project reviews, and direct mentor access for faster progress.'
                }
              ].map((item, idx) => (
                <details key={idx} className="bg-card rounded-lg border border-border/50 overflow-hidden group hover:border-accent/30 transition-colors">
                  <summary className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-background/50 transition-colors font-semibold">
                    {item.q}
                    <ChevronDown className="text-accent group-open:rotate-180 transition-transform" size={20} />
                  </summary>
                  <div className="px-6 pb-4 font-body text-sm text-foreground/70 border-t border-border/50">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="font-body text-base md:text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of successful real estate investors who've transformed their financial future with Blackhaus Academy.
            </p>
            <a
              href="https://blackhaus.kajabi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:bg-secondary transition-all hover:scale-105 inline-block"
            >
              Start Learning Today
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
