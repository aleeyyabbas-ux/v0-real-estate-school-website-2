'use client'

import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { faqData } from '@/lib/faqData'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

function FAQItem({ question, answer, isOpen, onToggle }: any) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between bg-card hover:bg-muted transition-colors text-left font-body text-sm"
      >
        <span className="font-semibold text-foreground">{question}</span>
        <ChevronDown
          size={16}
          className={`text-accent transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="px-4 py-3 bg-background border-t border-border">
          <p className="font-body text-sm text-foreground/70 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(0)

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-balance">
            Frequently Asked Questions
          </h1>
          <p className="font-body text-base md:text-lg text-primary-foreground/90 max-w-2xl">
            Find answers to common questions about Blackhaus University courses, programs, and real estate investing.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* FAQ Section */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-3">
              {faqData.map(item => (
                <FAQItem
                  key={item.id}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openId === item.id}
                  onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Still Have Questions */}
        <section className="py-12 md:py-16 bg-card">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Still Have Questions?</h2>
            <p className="font-body text-base text-foreground/70 mb-6 max-w-2xl mx-auto">
              Our support team is here to help. Reach out and we&apos;ll get back to you within 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="mailto:support@blackhaus.com"
                className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-semibold hover:bg-secondary transition-colors inline-block text-sm"
              >
                Email Us
              </a>
              <a
                href="https://blackhausuniversity.kajabi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-body font-semibold hover:opacity-90 transition-opacity inline-block"
              >
                Contact Support
              </a>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="font-body text-lg text-primary-foreground/90 mb-8">
              Join thousands of students who are transforming their financial futures through real estate investing.
            </p>
            <a
              href="https://blackhausuniversity.kajabi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-body font-semibold hover:bg-secondary transition-colors inline-block"
            >
              Start Your Journey
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
