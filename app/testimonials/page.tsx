import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Star } from 'lucide-react'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('testimonials')

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: 'Marcus Johnson',
      role: 'Real Estate Investor',
      content: 'Blackhaus University completely transformed how I approach real estate investing. The strategies I learned have already generated significant returns on my investments.',
      rating: 5,
      image: '🏠'
    },
    {
      name: 'Sarah Chen',
      role: 'Property Developer',
      content: 'The Bricks to Bucks course was exactly what I needed to scale my construction business. The framework is practical and immediately applicable.',
      rating: 5,
      image: '🏗️'
    },
    {
      name: 'James Rodriguez',
      role: 'Entrepreneur',
      content: 'Starting from zero knowledge about real estate, I was able to complete my first investment project successfully. Highly recommend Blackhaus.',
      rating: 5,
      image: '📈'
    },
    {
      name: 'Emily Washington',
      role: 'Financial Advisor',
      content: 'I recommend Blackhaus University to all my clients interested in diversifying their investment portfolio with real estate.',
      rating: 5,
      image: '💼'
    },
    {
      name: 'David Kim',
      role: 'Full-Time Investor',
      content: 'The Complete Edition bundle gave me everything I needed to transition from my 9-to-5 job to full-time real estate investing.',
      rating: 5,
      image: '🎯'
    },
    {
      name: 'Jessica Martinez',
      role: 'Business Owner',
      content: 'Outstanding education quality and excellent support from the team. This is the best investment I\'ve made in my professional development.',
      rating: 5,
      image: '⭐'
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl font-bold mb-4">Student Testimonials</h1>
            <p className="font-body text-lg text-foreground/70 max-w-2xl mx-auto">
              Hear directly from our students about their experiences and success with Blackhaus University
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-card rounded-xl p-8 shadow-lg border border-border/50 hover:shadow-xl transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-accent fill-accent" size={16} />
                  ))}
                </div>
                
                <p className="font-body text-foreground/80 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-foreground">{testimonial.name}</h3>
                    <p className="font-body text-sm text-foreground/60">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl p-8 md:p-12 text-center border border-accent/20">
            <h2 className="font-display text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
            <p className="font-body text-foreground/70 mb-8 max-w-2xl mx-auto">
              Join hundreds of successful investors who have transformed their financial future with Blackhaus University.
            </p>
            <a
              href="https://blackhaus.kajabi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body font-semibold hover:bg-secondary transition-colors text-lg"
            >
              Start Your Journey Today
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
