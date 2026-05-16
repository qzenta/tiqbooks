import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Tiqbooks - Service Terms & Conditions",
  description: "Tiqbooks Terms of Service. Read our terms and conditions for accounting, tax, and compliance services in Ghana.",
};

export default function TermsPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
            Terms of Service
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
              <h2 className="text-3xl font-bold text-navy-900 mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using Tiqbooks&apos; services, you accept and agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our services. These terms apply to all clients, 
                users, and visitors of our website and services.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">2. Services Provided</h2>
              <p className="mb-4">Tiqbooks provides the following services:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Bookkeeping and accounting services using QuickBooks and Sage</li>
                <li>Financial reporting and IFRS-compliant statements using Draftworx</li>
                <li>Company secretarial services and RGD compliance (Act 992)</li>
                <li>GRA tax filing and compliance services (VAT, CIT, PIT)</li>
                <li>Payroll management and SSNIT contributions</li>
                <li>Financial advisory and consulting services</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">3. Client Responsibilities</h2>
              <p className="mb-4">As a client, you agree to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate, complete, and timely information and documentation</li>
                <li>Maintain confidentiality of login credentials for any client portal</li>
                <li>Notify us promptly of any changes affecting your business or financial situation</li>
                <li>Comply with all applicable Ghanaian laws and regulations</li>
                <li>Pay all fees and charges in accordance with agreed terms</li>
                <li>Cooperate with regulatory authorities as required</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">4. Fees & Payment</h2>
              <p className="mb-4">
                All fees are quoted in Ghanaian Cedis (GHS ₵) and are due as specified in your service agreement. 
                We accept payments via:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>MTN Mobile Money (MoMo)</li>
                <li>Bank transfers</li>
                <li>Other agreed payment methods</li>
              </ul>
              <p className="mt-4">
                Late payments may incur interest charges and may result in suspension of services. All fees are 
                non-refundable unless otherwise specified in writing.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">5. Professional Standards</h2>
              <p>
                Tiqbooks operates in compliance with ICAG (Institute of Chartered Accountants Ghana) standards and 
                professional ethics. We maintain professional indemnity insurance and adhere to all applicable 
                accounting, tax, and regulatory requirements in Ghana.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">6. Confidentiality</h2>
              <p>
                We maintain strict confidentiality of all client information and financial data in accordance with 
                professional standards and the Ghana Data Protection Act. Client information is only disclosed as 
                required by law or with your explicit consent.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">7. Limitation of Liability</h2>
              <p>
                While we strive for accuracy and compliance, Tiqbooks&apos; liability is limited to the fees paid 
                for the specific service in question. We are not liable for indirect, consequential, or incidental 
                damages. Clients are responsible for reviewing and approving all work before submission to regulatory 
                authorities.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">8. Termination</h2>
              <p>
                Either party may terminate services with written notice. Upon termination, you remain responsible 
                for all fees incurred and any work completed. We will provide reasonable assistance in transitioning 
                your records to another service provider.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">9. Governing Law</h2>
              <p>
                These Terms of Service are governed by the laws of Ghana. Any disputes shall be resolved through 
                arbitration or in the courts of Ghana, in accordance with Ghanaian law.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">10. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Material changes will be communicated to 
                clients. Continued use of our services after changes constitutes acceptance of the updated terms.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">11. Contact Information</h2>
              <p className="mb-2">
                For questions about these Terms of Service, please contact us:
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
