import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { generateMetadata as generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata('terms')

export default function Terms() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Terms & Conditions
          </h1>
          <p className="font-body text-lg md:text-xl text-primary-foreground/90">
            Last Updated: January 2024
          </p>
        </div>
      </section>

      <main className="flex-1">
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 font-body text-foreground/80">
            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using this website and enrolling in Blackhaus University courses, you accept and agree to be
                  bound by and comply with these Terms and Conditions. If you do not agree to abide by the above, please do not
                  use this service.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">2. Use License</h2>
                <p className="mb-3">
                  Permission is granted to temporarily download one copy of the materials (information or software) on
                  Blackhaus University&apos;s website for personal, non-commercial transitory viewing only. This is the grant of
                  a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Modifying or copying the materials</li>
                  <li>Using the materials for any commercial purpose or for any public display</li>
                  <li>Attempting to decompile or reverse engineer any software contained on the website</li>
                  <li>Removing any copyright or other proprietary notations from the materials</li>
                  <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">3. Disclaimer</h2>
                <p className="mb-3">
                  The materials on Blackhaus University&apos;s website are provided on an &apos;as is&apos; basis. Blackhaus
                  University makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties
                  including, without limitation:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Implied warranties or conditions of merchantability, fitness for a particular purpose</li>
                  <li>Non-infringement of intellectual property or other violation of rights</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">4. Limitations of Liability</h2>
                <p>
                  In no event shall Blackhaus University or its suppliers be liable for any damages (including, without
                  limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or
                  inability to use the materials on Blackhaus University&apos;s website, even if Blackhaus University or an
                  authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">5. Accuracy of Materials</h2>
                <p>
                  The materials appearing on Blackhaus University&apos;s website could include technical, typographical, or
                  photographic errors. Blackhaus University does not warrant that any of the materials on the website are
                  accurate, complete, or current. Blackhaus University may make changes to the materials contained on the
                  website at any time without notice.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">6. Materials and Course Content</h2>
                <p className="mb-3">
                  When you enroll in a course, you receive access to educational materials including videos, documents, case
                  studies, and other resources. These materials are:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Licensed to you for personal, non-commercial educational use only</li>
                  <li>Protected by copyright and intellectual property laws</li>
                  <li>Not to be reproduced, distributed, or shared without permission</li>
                  <li>For your personal use throughout the duration of your access to the course</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">7. Course Refund Policy</h2>
                <p className="mb-3">
                  We offer a 30-day money-back guarantee for all course enrollments. If you are not satisfied with your
                  purchase within 30 days, you may request a full refund by contacting our support team. Refunds will be
                  processed within 7-10 business days.
                </p>
                <p>
                  Refunds are not available after the 30-day period has elapsed or if you have accessed a significant portion
                  of the course materials.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">8. Investment Disclaimer</h2>
                <p className="mb-3">
                  The content provided by Blackhaus University is for educational purposes only and should not be construed as
                  financial or investment advice. Real estate investing involves risk and is not suitable for everyone.
                </p>
                <p className="mb-3">
                  Past performance does not guarantee future results. Any projections, discussions of market opportunities, or
                  return expectations are based on assumptions that may or may not materialize. All investments carry risk,
                  including potential loss of principal.
                </p>
                <p>
                  Before making any investment decisions, consult with qualified professionals including attorneys, tax
                  advisors, and financial planners.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">9. Links</h2>
                <p>
                  Blackhaus University has not reviewed all of the sites linked to its website and is not responsible for the
                  contents of any such linked site. The inclusion of any link does not imply endorsement by Blackhaus
                  University of the site. Use of any such linked website is at the user&apos;s own risk.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">10. Modifications</h2>
                <p>
                  Blackhaus University may revise these Terms and Conditions for the website at any time without notice. By
                  using this website, you are agreeing to be bound by the then current version of these Terms and Conditions.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">11. Governing Law</h2>
                <p>
                  These Terms and Conditions and any separate agreements we may enter into to provide the Services are governed
                  by and construed in accordance with the laws of the jurisdiction in which Blackhaus University operates.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">12. Contact Information</h2>
                <p>
                  If you have any questions about these Terms and Conditions, please contact us at support@blackhausuniversity.com
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
