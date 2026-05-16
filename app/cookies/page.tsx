import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy | Tiqbooks - Cookie Usage & Preferences",
  description: "Tiqbooks Cookie Policy. Learn about how we use cookies on our website and manage your cookie preferences.",
};

export default function CookiesPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
            Cookie Policy
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
          <div className="space-y-8 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">1. What Are Cookies?</h2>
              <p>
                Cookies are small text files that are placed on your device when you visit our website. They help us 
                provide you with a better browsing experience by remembering your preferences and understanding how you 
                use our site. Cookies are widely used and are generally harmless.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">2. How We Use Cookies</h2>
              <p className="mb-4">We use cookies for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Essential Cookies:</strong> Required for the website to function properly (e.g., authentication, security)</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences (e.g., language, cookie consent)</li>
                <li><strong>Functional Cookies:</strong> Enable enhanced functionality and personalization</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">3. Types of Cookies We Use</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-2">Strictly Necessary Cookies</h3>
                  <p>
                    These cookies are essential for the website to function and cannot be switched off. They are usually 
                    set in response to actions you take, such as setting privacy preferences or filling in forms.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-2">Performance Cookies</h3>
                  <p>
                    These cookies allow us to count visits and traffic sources so we can measure and improve site performance. 
                    They help us understand which pages are most popular and how visitors move around the site.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-2">Functional Cookies</h3>
                  <p>
                    These cookies enable enhanced functionality and personalization, such as remembering your preferences 
                    and settings. They may be set by us or by third-party providers whose services we use.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">4. Third-Party Cookies</h2>
              <p>
                Some cookies are placed by third-party services that appear on our pages. We use services such as Google 
                Analytics to help us understand website usage. These third parties may use cookies to collect information 
                about your online activities across different websites.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">5. Managing Your Cookie Preferences</h2>
              <p className="mb-4">
                You can control and manage cookies in several ways:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Browser Settings:</strong> Most browsers allow you to refuse or accept cookies. You can also 
                delete cookies that have already been set. Check your browser&apos;s help menu for instructions.</li>
                <li><strong>Cookie Banner:</strong> When you first visit our site, you can accept or decline non-essential 
                cookies through our cookie consent banner.</li>
                <li><strong>Opt-Out Links:</strong> For third-party analytics cookies, you can opt out through the provider&apos;s 
                website (e.g., Google Analytics opt-out).</li>
              </ul>
              <p className="mt-4">
                Please note that blocking or deleting cookies may affect your ability to use certain features of our website.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">6. Cookie Consent</h2>
              <p>
                By continuing to use our website after viewing our cookie banner, you consent to our use of cookies as 
                described in this policy. You can withdraw your consent at any time by adjusting your browser settings or 
                clearing your cookies.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">7. Data Protection</h2>
              <p>
                Our use of cookies complies with the Ghana Data Protection Act, 2012 (Act 843). For more information about 
                how we protect your personal data, please see our <Link href="/privacy" className="text-navy-900 hover:underline font-semibold">Privacy Policy</Link>.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">8. Updates to This Policy</h2>
              <p>
                We may update this Cookie Policy from time to time to reflect changes in our practices or for legal, 
                operational, or regulatory reasons. We will notify you of any material changes by updating the &quot;Last 
                updated&quot; date on this page.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">9. Contact Us</h2>
              <p className="mb-2">
                If you have questions about our use of cookies, please contact us:
              </p>
              <p className="mb-2">
                <strong>Email:</strong> <a href="mailto:info@tiqbooks.com" className="text-navy-900 hover:underline">info@tiqbooks.com</a>
              </p>
              <p>
                <strong>Address:</strong> Accra, Ghana
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
