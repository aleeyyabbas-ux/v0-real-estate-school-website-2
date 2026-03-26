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
                <div key={idx} className="bg-background rounded-xl p-8 border border-border/50 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1 transition-all duration-300 group">
                  <h3 className="font-display text-2xl font-bold mb-3 text-accent group-hover:text-accent/90 transition-colors">{value.title}</h3>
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
                  location: "Austin, TX",
                  bio: "With 15+ years in real estate development and $2.5B+ in projects completed, James founded Blackhaus University to share the strategies that transformed his career. He specializes in ground-up construction and has developed over 200 single-family homes across Texas. James is passionate about teaching investors how to scale from fix-and-flip to new construction development.",
                  expertise: ["New Construction", "Land Development", "Scaling Strategy"],
                },
                {
                  name: "Sarah Chen",
                  title: "Director of Curriculum",
                  location: "Denver, CO",
                  bio: "A former commercial real estate analyst at CBRE, Sarah brings institutional-level market analysis expertise to our curriculum. She has personally analyzed over $500M in real estate transactions and now focuses on translating complex investment concepts into actionable strategies for our students. Sarah holds an MBA from Wharton with a concentration in Real Estate.",
                  expertise: ["Market Analysis", "Financial Modeling", "Due Diligence"],
                },
                {
                  name: "Marcus Johnson",
                  title: "Head of Student Success",
                  location: "Atlanta, GA",
                  bio: "Marcus started as a Blackhaus student and closed his first deal within 90 days of joining. Now with a portfolio of 12 rental properties, he leads our student success team to ensure every member gets the support they need. He personally mentors students through their first deals and hosts weekly Q&A sessions for the community.",
                  expertise: ["Student Mentorship", "Rental Portfolio", "First Deal Coaching"],
                },
              ].map((member, idx) => (
                <div key={idx} className="bg-card rounded-xl p-8 border border-border/50 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-20 h-20 bg-gradient-to-br from-accent/30 to-primary/30 rounded-xl mx-auto mb-5 flex items-center justify-center group-hover:from-accent/40 group-hover:to-primary/40 transition-colors">
                    <span className="font-display text-2xl font-bold text-accent">{member.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold mb-1 text-center group-hover:text-accent transition-colors">{member.name}</h3>
                  <p className="font-body text-accent font-semibold mb-1 text-center">{member.title}</p>
                  <p className="font-body text-foreground/50 text-xs mb-4 text-center">{member.location}</p>
                  <p className="font-body text-foreground/70 text-sm leading-relaxed mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.expertise.map((skill, i) => (
                      <span key={i} className="text-xs bg-accent/10 text-accent px-2.5 py-1 rounded-full font-semibold">
                        {skill}
                      </span>
                    ))}
                  </div>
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
