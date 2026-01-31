import { SEO } from '@/components/seo/SEO'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { config } from '@/lib/config'

export function TermsPage() {
  return (
    <>
      <SEO
        title="Terms of Use"
        description="Read our terms of use to understand the rules and regulations for using our website."
      />

      <div className="container py-8">
        <Breadcrumb items={[{ label: 'Terms of Use' }]} />

        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8">
            Terms of Use
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-secondary">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <h2>Acceptance of Terms</h2>
            <p>
              By accessing and using {config.siteName}, you accept and agree to be bound by these 
              Terms of Use. If you do not agree to these terms, please do not use our website.
            </p>

            <h2>Use of Content</h2>
            <p>
              All content on this website, including text, graphics, logos, and images, is the 
              property of {config.siteName} or its content suppliers and is protected by copyright laws.
            </p>
            <p>You may:</p>
            <ul>
              <li>View and read content for personal, non-commercial use</li>
              <li>Share links to our content on social media</li>
              <li>Print articles for personal use</li>
            </ul>
            <p>You may not:</p>
            <ul>
              <li>Reproduce, distribute, or republish content without permission</li>
              <li>Use content for commercial purposes</li>
              <li>Modify or create derivative works</li>
            </ul>

            <h2>User Conduct</h2>
            <p>When using our website, you agree to:</p>
            <ul>
              <li>Provide accurate information when required</li>
              <li>Use the website only for lawful purposes</li>
              <li>Not attempt to gain unauthorized access to our systems</li>
              <li>Not interfere with the proper functioning of the website</li>
            </ul>

            <h2>Disclaimer</h2>
            <p>
              The information provided on {config.siteName} is for general informational purposes 
              only. While we strive to provide accurate and up-to-date information, we make no 
              warranties about the completeness, reliability, or accuracy of this information.
            </p>
            <p>
              Our content is not intended to be a substitute for professional medical advice, 
              diagnosis, or treatment. Always seek the advice of qualified health providers with 
              any questions you may have.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              {config.siteName} shall not be liable for any indirect, incidental, special, 
              consequential, or punitive damages resulting from your use of or inability to 
              use the website.
            </p>

            <h2>External Links</h2>
            <p>
              Our website may contain links to external websites. We are not responsible for 
              the content or privacy practices of these sites. We encourage you to read the 
              terms and privacy policies of any linked websites.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Use at any time. Changes will be 
              effective immediately upon posting. Your continued use of the website after 
              changes constitutes acceptance of the new terms.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms of Use shall be governed by and construed in accordance with 
              applicable laws, without regard to conflict of law principles.
            </p>

            <h2>Contact</h2>
            <p>
              If you have questions about these Terms of Use, please contact us at 
              legal@{config.siteUrl.replace('https://', '')}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
