import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('contact')

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-3 text-balance">Get in Touch</h1>
          <p className="font-body text-base md:text-lg text-primary-foreground/90 max-w-2xl">
            Have questions about our programs? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form - Takes up 2 columns on desktop */}
            <div className="lg:col-span-2 bg-card rounded-xl p-8 shadow-lg border border-border/50 hover:border-accent/30 transition-colors">
              <h2 className="font-display text-2xl font-bold mb-6">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block font-body font-semibold text-foreground mb-2 text-sm">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 rounded-lg bg-background border border-border/50 font-body text-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-body font-semibold text-foreground mb-2 text-sm">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-2.5 rounded-lg bg-background border border-border/50 font-body text-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block font-body font-semibold text-foreground mb-2 text-sm">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="How can we help?"
                    className="w-full px-4 py-2.5 rounded-lg bg-background border border-border/50 font-body text-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-body font-semibold text-foreground mb-2 text-sm">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell us more about your inquiry..."
                    className="w-full px-4 py-2.5 rounded-lg bg-background border border-border/50 font-body text-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-semibold hover:bg-secondary transition-all duration-200 hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>

            {/* Contact Information - Sidebar */}
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold">Contact Info</h2>
              
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-6 border border-accent/30 hover:border-accent/50 transition-colors">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-1">Email</h3>
                    <p className="font-body text-foreground/80">support@blackhaus.com</p>
                    <p className="font-body text-xs text-foreground/60 mt-1">We respond within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 border border-primary/30 hover:border-primary/50 transition-colors">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-1">Phone</h3>
                    <p className="font-body text-foreground/80">+1 (555) 123-4567</p>
                    <p className="font-body text-xs text-foreground/60 mt-1">Mon-Fri, 9AM - 5PM EST</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-card to-card/80 rounded-xl p-6 border border-border/50 hover:border-accent/30 transition-colors">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg mb-1">Address</h3>
                    <p className="font-body text-foreground/80 text-sm leading-relaxed">
                      123 Real Estate Drive<br />
                      New York, NY 10001<br />
                      United States
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-card rounded-xl p-6 border border-border/50 space-y-3">
                <h4 className="font-display font-bold">Quick Links</h4>
                <div className="space-y-2">
                  <a href="/help" className="block text-accent hover:text-accent/80 font-body text-sm transition-colors">
                    → Help Center
                  </a>
                  <a href="/academy" className="block text-accent hover:text-accent/80 font-body text-sm transition-colors">
                    → View Programs
                  </a>
                  <a href="/projects" className="block text-accent hover:text-accent/80 font-body text-sm transition-colors">
                    → Student Projects
                  </a>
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
