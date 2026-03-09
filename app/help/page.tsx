import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { ChevronDown } from 'lucide-react'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('help')

export default function HelpPage() {
  const faqs = [
    {
      question: 'How do I enroll in a course?',
      answer: 'Visit our Academy page and select the course you\'re interested in. Click "Enroll" and you\'ll be directed to complete your enrollment through our learning platform.'
    },
    {
      question: 'What is the refund policy?',
      answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied with your course, contact our support team within 30 days of enrollment for a full refund.'
    },
    {
      question: 'Do I get lifetime access to course materials?',
      answer: 'Yes! Once you enroll, you have lifetime access to all course materials, including any future updates and additions.'
    },
    {
      question: 'Are there prerequisites for the advanced courses?',
      answer: 'We recommend completing Buck to Bricks before taking advanced courses, but it\'s not required. You can enroll in any course that matches your experience level.'
    },
    {
      question: 'How do I track my progress?',
      answer: 'Log into your student dashboard to view your progress, completed lessons, and certificates earned. Your progress syncs automatically.'
    },
    {
      question: 'Is there student support available?',
      answer: 'Yes! Our support team is available Monday-Friday, 9AM-5PM EST. Contact us at support@blackhaus.com or call our helpline.'
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl font-bold mb-4">Help Center</h1>
            <p className="font-body text-lg text-foreground/70">
              Find answers to commonly asked questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, idx) => (
              <details key={idx} className="bg-card rounded-lg border border-border/50 overflow-hidden group hover:border-accent/30 transition-colors">
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-background/50 transition-colors font-body font-semibold text-foreground">
                  {faq.question}
                  <ChevronDown className="text-accent group-open:rotate-180 transition-transform flex-shrink-0" size={20} />
                </summary>
                <div className="px-6 pb-4 font-body text-sm text-foreground/70 border-t border-border/50">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 bg-card rounded-xl p-8 border border-border/50">
            <h2 className="font-display text-2xl font-bold mb-4">Still need help?</h2>
            <p className="font-body text-foreground/70 mb-6">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <a
              href="/contact"
              className="inline-block bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-semibold hover:bg-secondary transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
