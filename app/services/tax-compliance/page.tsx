"use client";

import Link from "next/link";
import { Receipt, CheckCircle, FileText, HelpCircle } from "lucide-react";
import { useState } from "react";

const taxComplianceFaqs = [
  {
    question: "What tax services do you provide?",
    answer: "We provide VAT (Value Added Tax), CIT (Corporate Income Tax), PIT (Personal Income Tax), PAYE management, and tax audit support. We also offer tax planning and strategy consultations.",
  },
  {
    question: "When are tax returns due?",
    answer: "VAT returns are typically due monthly or quarterly depending on registration. CIT returns are annual (usually within 4 months of year-end). PAYE is monthly. We track all deadlines and file on time.",
  },
  {
    question: "What is a Tax Clearance Certificate?",
    answer: "A TCC issued by GRA shows you have no outstanding tax liabilities. It's required for government contracts, loans, and certain business operations. We assist with TCC applications.",
  },
  {
    question: "How can we reduce our tax liability legally?",
    answer: "Through tax planning. We review your finances, identify deductions, optimize timing, and structure your business efficiently to minimize taxes within legal limits.",
  },
  {
    question: "What happens if we file late?",
    answer: "Late filing incurs penalties from GRA. We ensure timely filing to avoid penalties. If you're already late, we can help with penalty waiver requests.",
  },
  {
    question: "Do you help with tax audits?",
    answer: "Yes. We prepare audit response documentation, represent you in communications with GRA, and provide expert support throughout the audit process.",
  },
];

export default function TaxCompliancePage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-90"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1554224311-beee415c15db?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 to-navy-900/50" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Expert Tax & Compliance Services
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Navigate Ghana's complex tax requirements with confidence.
              GRA-compliant filing, tax planning, and ongoing compliance support.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Tax Management Simplified</h2>
              <p className="text-lg text-gray-600 mb-4">
                Tax compliance in Ghana can be complex with multiple tax types, deadlines, and regulatory changes.
                Non-compliance results in penalties and business disruption.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We handle all your GRA interactions, file timely tax returns, optimize your tax position,
                and ensure you're always compliant with current regulations.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">VAT return filing and compliance</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">CIT and PIT preparation</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Tax planning and strategy</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">GRA audit support and representation</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center h-96">
              <Receipt className="w-48 h-48 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Tax Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Tax Services We Manage</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">VAT (Value Added Tax)</h3>
              <p className="text-gray-600 mb-4">
                VAT is collected on supplies of goods and services. If you're VAT-registered,
                you must file returns monthly or quarterly depending on your turnover.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• VAT registration assessment</li>
                <li>• Monthly/quarterly VAT returns</li>
                <li>• VAT compliance monitoring</li>
                <li>• Input and output tax reconciliation</li>
                <li>• VAT audit support</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">CIT (Corporate Income Tax)</h3>
              <p className="text-gray-600 mb-4">
                CIT is tax on company profits. Annual returns are filed after year-end,
                usually within 4 months.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• CIT computation and return preparation</li>
                <li>• Deductible expense verification</li>
                <li>• Investment allowance claims</li>
                <li>• Loss carryforward management</li>
                <li>• CIT payment scheduling</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">PIT (Personal Income Tax)</h3>
              <p className="text-gray-600 mb-4">
                PIT applies to personal income from employment and self-employment.
                Sole traders and partners must file annual returns.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Personal income computation</li>
                <li>• Self-employment income filing</li>
                <li>• Personal allowance claims</li>
                <li>• Rental income returns</li>
                <li>• PIT reconciliation and payment</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Tax Planning & Strategy</h3>
              <p className="text-gray-600 mb-4">
                Beyond compliance, we optimize your tax position through strategic planning
                and legitimate tax minimization.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Annual tax planning review</li>
                <li>• Business structure optimization</li>
                <li>• Deduction identification</li>
                <li>• Timing strategies</li>
                <li>• Investment incentive planning</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Our Tax Compliance Process</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: "1", title: "Assessment", desc: "Review tax obligations" },
              { step: "2", title: "Planning", desc: "Optimize tax position" },
              { step: "3", title: "Preparation", desc: "Prepare returns" },
              { step: "4", title: "Filing", desc: "Submit to GRA" },
              { step: "5", title: "Support", desc: "Ongoing compliance" },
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

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Benefits of Professional Tax Services</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Compliance Certainty", desc: "Sleep soundly knowing your taxes are filed correctly and on time." },
              { title: "Penalty Avoidance", desc: "No more surprise GRA penalties. We ensure timely, accurate filing." },
              { title: "Tax Optimization", desc: "Legal strategies to reduce your tax bill and improve cash flow." },
              { title: "GRA Representation", desc: "We represent you if audited, providing expert support." },
              { title: "Time Savings", desc: "Focus on your business while we handle all tax matters." },
              { title: "Regulatory Updates", desc: "Stay informed of tax law changes that affect your business." },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold text-navy-900 mb-3 flex items-center">
                  <FileText className="w-5 h-5 mr-3 text-green-600" />
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Tax Services in Our Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Starter</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Annual VAT (if applicable)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Basic tax advisory</span>
                </li>
              </ul>
            </div>

            <div className="bg-navy-900 text-white rounded-lg p-8 shadow-xl ring-2 ring-navy-900">
              <div className="text-sm font-bold text-green-400 mb-2">RECOMMENDED</div>
              <h3 className="text-xl font-bold mb-4">Professional</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Quarterly/annual VAT</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>CIT & PIT returns</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Tax clearance support</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Enterprise</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">All Professional + more</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Tax planning strategy</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Audit support & representation</span>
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Tax & Compliance Questions</h2>
          <div className="space-y-4">
            {taxComplianceFaqs.map((faq, index) => (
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
          <h2 className="text-4xl font-bold mb-6">Let's Handle Your Taxes</h2>
          <p className="text-xl text-white/90 mb-8">
            Stop worrying about tax deadlines and compliance. Our experts handle it all.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl"
          >
            Schedule a Tax Review
          </Link>
        </div>
      </section>
    </main>
  );
}
