import { SEO } from '@/components/seo/SEO'
import { Breadcrumb } from '@/components/seo/Breadcrumb'
import { config } from '@/lib/config'

export function PrivacyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Read our privacy policy to understand how we collect, use, and protect your personal information."
      />

      <div className="container py-8">
        <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8">
            Privacy Policy
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-secondary">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <h2>Introduction</h2>
            <p>
              At {config.siteName}, we are committed to protecting your privacy. This Privacy Policy 
              explains how we collect, use, disclose, and safeguard your information when you visit 
              our website.
            </p>

            <h2>Information We Collect</h2>
            <p>We may collect information about you in various ways, including:</p>
            <ul>
              <li><strong>Personal Data:</strong> Name, email address, and other information you voluntarily provide when subscribing to our newsletter or contacting us.</li>
              <li><strong>Usage Data:</strong> Information about how you access and use our website, including IP address, browser type, pages visited, and time spent on pages.</li>
              <li><strong>Cookies:</strong> We use cookies and similar tracking technologies to track activity on our website and improve your experience.</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide, maintain, and improve our website</li>
              <li>Send you newsletters and marketing communications (with your consent)</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Analyze usage patterns to improve user experience</li>
              <li>Detect and prevent fraud or abuse</li>
            </ul>

            <h2>Analytics and Advertising</h2>
            <p>
              We use analytics tools to understand how visitors interact with our website. We may 
              also display advertisements through third-party advertising networks. These services 
              may use cookies to serve ads based on your browsing history.
            </p>

            <h2>Third-Party Services</h2>
            <p>
              We may share your information with third-party service providers who perform services 
              on our behalf, such as email delivery and analytics. These providers are obligated to 
              protect your information.
            </p>

            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access, update, or delete your personal information</li>
              <li>Opt-out of marketing communications</li>
              <li>Disable cookies through your browser settings</li>
              <li>Request a copy of your data</li>
            </ul>

            <h2>Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information. 
              However, no method of transmission over the Internet is 100% secure.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any 
              changes by posting the new Privacy Policy on this page.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at 
              privacy@{config.siteUrl.replace('https://', '')}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
