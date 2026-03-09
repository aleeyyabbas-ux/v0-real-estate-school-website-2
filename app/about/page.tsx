import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { HeroSection } from '@/components/SectionComponents'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('about')

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      <HeroSection
        title="Our Story"
        subtitle="How Blackhaus University is changing real estate education"
        backgroundImage="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop"
      />

      <main className="flex-1">
        {/* Our Mission Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="font-body text-lg text-foreground/70 mb-6 leading-relaxed">
              At Blackhaus University, we&apos;re on a mission to democratize real estate education. We believe that anyone with
              determination and the right knowledge can build wealth through real estate investing and development. Our goal is to
              provide the most comprehensive, practical, and actionable education in real estate investing and new construction
              development.
            </p>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Our Core Values</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Excellence",
                  description:
                    "We maintain the highest standards in everything we do, from course content to student support. Excellence is not an act but a habit.",
                },
                {
                  title: "Transparency",
                  description:
                    "We believe in honest communication about real estate investing—the opportunities and the challenges. No hype, just real knowledge.",
                },
                {
                  title: "Community",
                  description:
                    "We foster a supportive community where students help each other succeed. Rising tides lift all boats.",
                },
                {
                  title: "Innovation",
                  description:
                    "Real estate is evolving rapidly. We stay ahead of trends and teach strategies that work in today&apos;s market.",
                },
                {
                  title: "Integrity",
                  description:
                    "We operate with unwavering integrity. Your trust is paramount, and we earn it every day.",
                },
                {
                  title: "Impact",
                  description:
                    "We measure success not just by our growth, but by the positive impact we create in our students&apos; lives.",
                },
              ].map((value, idx) => (
                <div key={idx} className="bg-background rounded-lg p-8">
                  <h3 className="font-display text-2xl font-bold mb-3 text-accent">{value.title}</h3>
                  <p className="font-body text-foreground/70">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Team Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Meet Our Leadership</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "James Peterson",
                  title: "Founder & CEO",
                  bio: "15+ years in real estate development with $2.5B+ in projects completed.",
                },
                {
                  name: "Sarah Chen",
                  title: "Director of Curriculum",
                  bio: "Former commercial real estate analyst with expertise in market analysis and strategy.",
                },
                {
                  name: "Marcus Johnson",
                  title: "Head of Student Success",
                  bio: "Passionate about helping students achieve their real estate investing goals.",
                },
              ].map((member, idx) => (
                <div key={idx} className="bg-card rounded-lg p-8 text-center">
                  <div className="w-24 h-24 bg-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-4xl">👤</span>
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2">{member.name}</h3>
                  <p className="font-body text-accent font-semibold mb-2">{member.title}</p>
                  <p className="font-body text-foreground/70 text-sm">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Our Impact</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  number: "5000+",
                  label: "Students Educated",
                  description: "Individuals who have completed our courses and courses",
                },
                {
                  number: "$2.5B+",
                  label: "Projects Developed",
                  description: "Total value of student-led real estate projects",
                },
                {
                  number: "45+",
                  label: "Active Communities",
                  description: "Students operating in markets across North America",
                },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="font-display text-5xl font-bold text-accent mb-3">{stat.number}</div>
                  <h3 className="font-display text-xl font-bold mb-2">{stat.label}</h3>
                  <p className="font-body text-primary-foreground/80">{stat.description}</p>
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
