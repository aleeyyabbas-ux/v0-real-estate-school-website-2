import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { MapPin, Briefcase } from 'lucide-react'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('careers')

export default function CareersPage() {
  const jobs = [
    {
      title: 'Course Instructor',
      type: 'Full-Time',
      location: 'Remote',
      description: 'Teach real estate investment courses to our growing student base. Share your expertise and help students succeed.'
    },
    {
      title: 'Student Success Coach',
      type: 'Full-Time',
      location: 'Remote',
      description: 'Support students throughout their learning journey. Provide guidance, answer questions, and celebrate their wins.'
    },
    {
      title: 'Content Creator',
      type: 'Full-Time',
      location: 'Remote',
      description: 'Create engaging course materials, videos, and resources. Help make complex real estate concepts easy to understand.'
    },
    {
      title: 'Marketing Manager',
      type: 'Full-Time',
      location: 'New York, NY',
      description: 'Lead marketing efforts to reach new students. Build campaigns that showcase the value of our courses.'
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl font-bold mb-4">Join Our Team</h1>
            <p className="font-body text-lg text-foreground/70 max-w-2xl mx-auto">
              Help us revolutionize real estate education and empower the next generation of investors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {jobs.map((job, idx) => (
              <div key={idx} className="bg-card rounded-xl p-6 shadow-lg border border-border/50 hover:shadow-xl transition-shadow">
                <h3 className="font-display font-bold text-xl mb-3">{job.title}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 font-body text-sm text-foreground/70">
                    <Briefcase size={16} className="text-accent" />
                    {job.type}
                  </div>
                  <div className="flex items-center gap-2 font-body text-sm text-foreground/70">
                    <MapPin size={16} className="text-accent" />
                    {job.location}
                  </div>
                </div>
                <p className="font-body text-foreground/80 mb-4">{job.description}</p>
                <button className="text-accent font-body font-semibold hover:text-secondary transition-colors">
                  Apply Now →
                </button>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl p-8 md:p-12 text-center border border-accent/20">
            <h2 className="font-display text-2xl font-bold mb-4">Don't see your role?</h2>
            <p className="font-body text-foreground/70 mb-6">
              We're always looking for talented individuals who are passionate about real estate education. Send us your resume and let us know how you can contribute.
            </p>
            <a
              href="mailto:careers@blackhaus.com"
              className="inline-block bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-semibold hover:bg-secondary transition-colors"
            >
              Send Your Resume
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
