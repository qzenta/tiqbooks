import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Tiqbooks - Data Protection & Privacy",
  description: "Tiqbooks Privacy Policy. Learn how we protect your data in compliance with the Ghana Data Protection Act and ICAG standards.",
};

export default function PrivacyPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
            Privacy Policy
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
              <h2 className="text-3xl font-bold text-navy-900 mb-4">1. Introduction</h2>
              <p>
                Tiqbooks (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy and personal data. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our accounting 
                and financial services. We operate in compliance with the Ghana Data Protection Act, 2012 (Act 843) and adhere to 
                applicable professional accounting and data protection standards.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">2. Information We Collect</h2>
              <p className="mb-4">We may collect the following types of information:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Personal Information:</strong> Name, email address, phone number, business name, and contact details.</li>
                <li><strong>Financial Information:</strong> Accounting records, tax documents, payroll data, and financial statements.</li>
                <li><strong>Business Information:</strong> Company registration details, RGD filings, and compliance documentation.</li>
                <li><strong>Technical Information:</strong> IP address, browser type, device information, and website usage data.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">We use your information to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accounting, tax, and compliance services</li>
                <li>Process GRA tax filings and RGD submissions</li>
                <li>Manage payroll and SSNIT contributions</li>
                <li>Communicate with you about our services</li>
                <li>Comply with legal and regulatory obligations</li>
                <li>Improve our services and website experience</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">4. Data Protection & Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, 
                alteration, disclosure, or destruction. This includes encryption, secure servers, access controls, and regular security 
                assessments. All data is stored in compliance with the Ghana Data Protection Act requirements.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">5. Data Sharing & Disclosure</h2>
              <p className="mb-4">We may share your information with:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Regulatory Authorities:</strong> GRA, RGD, SSNIT, and other government agencies as required by law</li>
                <li><strong>Service Providers:</strong> Trusted third-party providers who assist in delivering our services</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or regulatory compliance</li>
              </ul>
              <p className="mt-4">
                We do not sell your personal information to third parties for marketing purposes.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">6. Your Rights</h2>
              <p className="mb-4">Under the Ghana Data Protection Act, you have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data (subject to legal retention requirements)</li>
                <li>Object to processing of your data</li>
                <li>Data portability</li>
                <li>Lodge a complaint with the Data Protection Commission</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">7. Data Retention</h2>
              <p>
                We retain your personal data for as long as necessary to provide our services and comply with legal obligations, 
                including tax and accounting record retention requirements. Financial records are typically retained for a minimum 
                of 7 years as required by Ghanaian law and professional accounting standards.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">8. Cookies & Tracking</h2>
              <p>
                Our website uses cookies to enhance your browsing experience. For detailed information about our cookie usage, 
                please see our <Link href="/cookies" className="text-navy-900 hover:underline font-semibold">Cookie Policy</Link>.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">9. Contact Us</h2>
              <p className="mb-2">
                If you have questions about this Privacy Policy or wish to exercise your data protection rights, please contact us:
              </p>
              <p className="mb-2">
                <strong>Email:</strong> <a href="mailto:info@tiqbooks.com" className="text-navy-900 hover:underline">info@tiqbooks.com</a>
              </p>
              <p>
                <strong>Address:</strong> Accra, Ghana
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">10. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the 
                new policy on this page and updating the &quot;Last updated&quot; date. Your continued use of our services after 
                such changes constitutes acceptance of the updated policy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
