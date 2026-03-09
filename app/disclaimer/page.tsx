import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('disclaimer')

export default function DisclaimerPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <h1 className="font-display text-4xl font-bold mb-8">Disclaimer</h1>
          
          <div className="prose prose-invert max-w-none space-y-6 font-body text-foreground/90">
            <p className="text-lg font-semibold text-accent">
              IMPORTANT: Please read this disclaimer carefully before using our services.
            </p>

            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Educational Purpose</h2>
              <p>
                The content provided by Blackhaus University is for educational and informational purposes only. It is not intended to be, and should not be construed as, professional financial, legal, or investment advice.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold">No Guarantees</h2>
              <p>
                Past performance does not guarantee future results. Real estate investment involves substantial risk of loss. The examples and case studies presented are not necessarily representative of all outcomes and should not be viewed as typical or guaranteed results.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Individual Circumstances</h2>
              <p>
                Every individual's financial situation is unique. Before making any investment decisions, you should consult with qualified professionals including financial advisors, tax specialists, and legal counsel.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Risk Acknowledgment</h2>
              <p>
                Real estate investing carries inherent risks including but not limited to: market volatility, liquidity risk, leverage risk, and regulatory changes. You may lose some or all of your investment.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Limitation of Liability</h2>
              <p>
                Blackhaus University and its instructors shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from your use of our services or reliance on any information provided.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Contact Us</h2>
              <p>
                If you have questions about this disclaimer, please contact us at:
              </p>
              <p>
                Email: legal@blackhaus.com
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
