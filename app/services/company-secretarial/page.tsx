"use client";

import Link from "next/link";
import { Building2, CheckCircle, Shield, HelpCircle } from "lucide-react";
import { useState } from "react";

const companySectarialFaqs = [
  {
    question: "What is the Companies Act, 2019 (Act 992)?",
    answer: "Act 992 is Ghana's primary legislation governing company registration, operations, and compliance. All companies must comply with its requirements for corporate governance, annual returns, and statutory disclosures.",
  },
  {
    question: "When are Annual Returns due?",
    answer: "Annual Returns must be filed within 18 months of incorporation, and annually thereafter on your company's anniversary date. Late filing incurs penalties from the Registrar General's Department.",
  },
  {
    question: "What documents must be filed with RGD?",
    answer: "Common filings include: Annual Returns, Board Resolutions, Changes of Directors/Company Secretary, Share Capital Alterations, and Statutory Register updates. We handle all documentation required under Act 992.",
  },
  {
    question: "What happens if we don't file Annual Returns?",
    answer: "The company risks being struck off the register, losing legal status, penalties, and reputational damage. We ensure timely filing to maintain your company's good standing.",
  },
  {
    question: "Can you help with company registration?",
    answer: "Yes. We can assist with new company registration including name reservation, registration under Act 992, obtaining Tax ID, and setting up statutory registers.",
  },
  {
    question: "How often do you file with RGD?",
    answer: "Starter plans include basic annual filing support. Professional includes Annual Returns and basic secretarial. Enterprise includes comprehensive ongoing compliance monitoring.",
  },
];

export default function CompanySecretarialPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-90"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 to-navy-900/50" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Company Secretarial & RGD Compliance
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Expert guidance through Ghana's company registration and compliance requirements.
              We ensure your company stays compliant with Act 992 and maintains good standing with RGD.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Company Compliance Made Easy</h2>
              <p className="text-lg text-gray-600 mb-4">
                The Registrar General's Department (RGD) enforces Ghana's Companies Act, 2019 (Act 992).
                Non-compliance can result in penalties, strike-offs, and legal consequences.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We handle all RGD filings, ensure timely Annual Returns submission, manage statutory registers,
                and keep your company fully compliant with all legal requirements.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Annual Returns filing and compliance</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Board resolution preparation</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Corporate governance advisory</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Statutory register management</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center h-96">
              <Building2 className="w-48 h-48 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Our Company Secretarial Services</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4 flex items-center">
                <Shield className="w-6 h-6 mr-3 text-green-600" />
                Annual Returns Filing
              </h3>
              <p className="text-gray-600 mb-4">
                We prepare and file your Annual Returns with the Registrar General's Department within
                the required 18-month timeline. This ensures your company maintains good standing.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Preparation of Annual Return forms</li>
                <li>• Director and company secretary information</li>
                <li>• Share capital and shareholding details</li>
                <li>• Financial statement attachments</li>
                <li>• Timely RGD submission</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4 flex items-center">
                <Shield className="w-6 h-6 mr-3 text-green-600" />
                Board Resolutions & Changes
              </h3>
              <p className="text-gray-600 mb-4">
                From appointing new directors to share capital changes, we prepare Board Resolutions
                and file all necessary notifications with RGD.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Director and secretary appointments/changes</li>
                <li>• Registered office changes</li>
                <li>• Share capital alterations</li>
                <li>• Board resolution documentation</li>
                <li>• RGD change notifications</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4 flex items-center">
                <Shield className="w-6 h-6 mr-3 text-green-600" />
                Statutory Register Management
              </h3>
              <p className="text-gray-600 mb-4">
                Act 992 requires companies to maintain detailed statutory registers.
                We ensure these are properly maintained and updated.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Directors register maintenance</li>
                <li>• Members/shareholders register</li>
                <li>• Share certificate tracking</li>
                <li>• Debentures register (if applicable)</li>
                <li>• Charges register</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4 flex items-center">
                <Shield className="w-6 h-6 mr-3 text-green-600" />
                Company Registration
              </h3>
              <p className="text-gray-600 mb-4">
                Starting a new company? We handle the complete registration process
                including name reservation and incorporation.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Company name searches & reservation</li>
                <li>• Registration documents preparation</li>
                <li>• RGD filing and submission</li>
                <li>• Certificate of incorporation receipt</li>
                <li>• Statutory setup and registers creation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Act 992 Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 border-l-4 border-navy-900 p-8 rounded-r-lg">
            <h3 className="text-2xl font-bold text-navy-900 mb-4">Companies Act, 2019 (Act 992) Compliance</h3>
            <p className="text-gray-700 mb-4">
              Act 992 establishes the framework for company registration and operation in Ghana.
              Key compliance requirements include:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Annual Returns within 18 months of incorporation</li>
                <li>• Annual Returns every 12 months thereafter</li>
                <li>• Timely filing prevents strike-off and penalties</li>
                <li>• Directors must be registered and disclosed</li>
              </ul>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Company Secretary required for private companies</li>
                <li>• Statutory registers must be maintained</li>
                <li>• Share transfers and changes must be recorded</li>
                <li>• Board meetings and resolutions must be documented</li>
              </ul>
            </div>
            <p className="text-gray-700 mt-4">
              <strong>Non-compliance consequences:</strong> Strike-off from register, penalties up to ₵12,000,
              suspension of business operations, and loss of legal status.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Our Compliance Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Review", desc: "Audit current compliance status" },
              { step: "2", title: "Prepare", desc: "Prepare all required documents" },
              { step: "3", title: "File", desc: "Submit to RGD on time" },
              { step: "4", title: "Monitor", desc: "Track compliance deadlines" },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-navy-900 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Company Secretarial in Our Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Starter</h3>
              <p className="text-gray-600 mb-6">Basic support</p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-400">✗</span>
                  <span className="text-gray-700">No RGD filings included</span>
                </li>
                <li className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-400">ℹ</span>
                  <span className="text-gray-700">Available as add-on</span>
                </li>
              </ul>
            </div>

            <div className="bg-navy-900 text-white rounded-lg p-8 shadow-xl ring-2 ring-navy-900">
              <div className="text-sm font-bold text-green-400 mb-2">POPULAR</div>
              <h3 className="text-xl font-bold mb-4">Professional</h3>
              <p className="text-gray-300 mb-6">Annual Returns & secretarial</p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Annual Returns filing</span>
                </li>
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Basic board resolutions</span>
                </li>
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Compliance support</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Enterprise</h3>
              <p className="text-gray-600 mb-6">Full compliance management</p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">All Professional features</span>
                </li>
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Continuous compliance monitoring</span>
                </li>
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Proactive deadline tracking</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link href="/pricing" className="text-navy-900 font-semibold hover:underline">
              View Complete Pricing Page →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Company Secretarial Questions</h2>
          <div className="space-y-4">
            {companySectarialFaqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-white">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-navy-900 text-left flex-1">{faq.question}</span>
                  <HelpCircle className={`w-5 h-5 text-navy-900 flex-shrink-0 ml-4 transition-transform ${expandedFaq === index ? "rotate-180" : ""}`} />
                </button>
                {expandedFaq === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Stay Compliant with RGD</h2>
          <p className="text-xl text-white/90 mb-8">
            Don't let compliance deadlines sneak up on you. Let us manage your company secretarial needs.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl"
          >
            Get a Quote Today
          </Link>
        </div>
      </section>
    </main>
  );
}
