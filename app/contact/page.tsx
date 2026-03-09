import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Mail, Phone, MapPin } from 'lucide-react'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('contact')

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl font-bold mb-4">Get in Touch</h1>
            <p className="font-body text-lg text-foreground/70 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border/50">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-body font-semibold text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-2 rounded-lg bg-background border border-border/50 font-body text-foreground focus:outline-none focus:border-accent"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-body font-semibold text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-2 rounded-lg bg-background border border-border/50 font-body text-foreground focus:outline-none focus:border-accent"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block font-body font-semibold text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-2 rounded-lg bg-background border border-border/50 font-body text-foreground focus:outline-none focus:border-accent"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-body font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-2 rounded-lg bg-background border border-border/50 font-body text-foreground focus:outline-none focus:border-accent resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-semibold hover:bg-secondary transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-card rounded-xl p-8 shadow-lg border border-border/50">
                <div className="flex gap-4">
                  <Mail className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-display font-bold text-lg mb-2">Email</h3>
                    <p className="font-body text-foreground/70 mb-1">support@blackhaus.com</p>
                    <p className="font-body text-sm text-foreground/60">We respond within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-lg border border-border/50">
                <div className="flex gap-4">
                  <Phone className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-display font-bold text-lg mb-2">Phone</h3>
                    <p className="font-body text-foreground/70 mb-1">+1 (555) 123-4567</p>
                    <p className="font-body text-sm text-foreground/60">Monday - Friday, 9AM - 5PM EST</p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-xl p-8 shadow-lg border border-border/50">
                <div className="flex gap-4">
                  <MapPin className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-display font-bold text-lg mb-2">Address</h3>
                    <p className="font-body text-foreground/70">
                      123 Real Estate Drive<br />
                      New York, NY 10001<br />
                      United States
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
