"use client";

import Link from "next/link";
import { FileText, CheckCircle, BarChart3, HelpCircle } from "lucide-react";
import { useState } from "react";

const financialReportingFaqs = [
  {
    question: "What are IFRS financial statements?",
    answer: "IFRS (International Financial Reporting Standards) are globally accepted accounting standards. They ensure your financial statements are comparable internationally and meet regulatory requirements in Ghana.",
  },
  {
    question: "How often will I receive reports?",
    answer: "All plans include monthly financial statements. Starter provides basic reports, Professional includes IFRS-compliant reports with analysis, and Enterprise includes detailed management reports with ad-hoc analysis.",
  },
  {
    question: "What's the difference between accounting software reports and professional financial statements?",
    answer: "Software reports are automated and basic. Professional statements are prepared by accountants, include analysis, adjust for accruals/deferrals, and are formatted for stakeholders, lenders, or investors.",
  },
  {
    question: "Can I use these statements for bank loans?",
    answer: "Yes. Our IFRS-compliant statements (Professional and Enterprise tiers) are acceptable to banks, investors, and regulators. Starter plan basic reports may not be sufficient for formal lending.",
  },
  {
    question: "Do you prepare consolidated financial statements?",
    answer: "Yes, if you have multiple entities or subsidiaries. This requires the Enterprise plan and custom setup, but we can handle complex consolidations.",
  },
  {
    question: "How long does it take to prepare financial statements?",
    answer: "Monthly statements are typically prepared within 10 business days of month-end. Year-end auditable statements may take 3-4 weeks depending on complexity.",
  },
];

export default function FinancialReportingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-90"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1522869635100-ce306e08a5ba?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 to-navy-900/50" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Professional Financial Reporting
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              IFRS-compliant financial statements prepared by professional accountants.
              Understand your business performance with expert analysis and insights.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">What We Provide</h2>
              <p className="text-lg text-gray-600 mb-4">
                Financial statements are the official report of your business's financial performance
                and position. They're essential for stakeholders, lenders, investors, and regulatory compliance.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We prepare comprehensive, IFRS-compliant financial statements using Draftworx—the leading
                platform for professional financial reporting in Africa. Our statements are accurate, timely,
                and backed by our professional expertise.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Balance sheets & income statements</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Cash flow statements</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Management reports & analysis</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">IFRS compliance assurance</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center h-96">
              <FileText className="w-48 h-48 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Statements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Core Financial Statements We Prepare</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Income Statement</h3>
              <p className="text-gray-600 mb-4">
                Shows your revenue, expenses, and net profit/loss over a period. Essential for understanding
                profitability and where your money comes from and goes.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Revenue and cost of goods sold</li>
                <li>• Operating expenses breakdown</li>
                <li>• EBITDA and net profit</li>
                <li>• Year-over-year comparison</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Balance Sheet</h3>
              <p className="text-gray-600 mb-4">
                A snapshot of your assets, liabilities, and equity at a specific date. Shows the financial
                health and stability of your business.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Current and non-current assets</li>
                <li>• Liabilities breakdown</li>
                <li>• Shareholders' equity</li>
                <li>• Solvency analysis</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Cash Flow Statement</h3>
              <p className="text-gray-600 mb-4">
                Tracks the actual movement of cash through your business. Critical for understanding
                liquidity and your ability to meet obligations.
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Operating cash flow</li>
                <li>• Investing activities</li>
                <li>• Financing activities</li>
                <li>• Cash position analysis</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Draftworx Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 border-l-4 border-navy-900 p-8 rounded-r-lg mb-8">
            <h3 className="text-2xl font-bold text-navy-900 mb-3">Powered by Draftworx</h3>
            <p className="text-gray-700 leading-relaxed">
              We use Draftworx, the leading cloud-based financial reporting software in Africa,
              to prepare all our IFRS-compliant financial statements. Draftworx automates the preparation
              process, ensures consistency, and integrates seamlessly with your bookkeeping data from QuickBooks or Sage.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Our Financial Reporting Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Data Verification", desc: "Review bookkeeping and reconciliations" },
              { step: "2", title: "Adjustments", desc: "Accrue expenses and defer revenue" },
              { step: "3", title: "Statement Preparation", desc: "Generate IFRS-compliant statements" },
              { step: "4", title: "Review & Delivery", desc: "QA check and provide to stakeholders" },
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Benefits of Professional Financial Reporting</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Stakeholder Confidence", desc: "Professionally prepared statements earn trust from investors, lenders, and partners." },
              { title: "Better Decision Making", desc: "Detailed reports and analysis help you understand your business deeply." },
              { title: "Regulatory Compliance", desc: "IFRS statements ensure compliance with Ghanaian regulations." },
              { title: "Access to Finance", desc: "Banks and investors require professional financial statements." },
              { title: "Performance Benchmarking", desc: "Compare your performance against industry standards." },
              { title: "Tax Planning", desc: "Detailed reports support tax planning and compliance." },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold text-navy-900 mb-3 flex items-center">
                  <BarChart3 className="w-5 h-5 mr-3 text-green-600" />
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Financial Reporting in Our Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Starter</h3>
              <p className="text-gray-600 mb-6">Basic monthly summaries</p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Basic monthly reports</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Annual summary</span>
                </li>
              </ul>
            </div>

            <div className="bg-navy-900 text-white rounded-lg p-8 shadow-xl ring-2 ring-navy-900">
              <div className="text-sm font-bold text-green-400 mb-2">RECOMMENDED</div>
              <h3 className="text-xl font-bold mb-4">Professional</h3>
              <p className="text-gray-300 mb-6">IFRS compliant statements</p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">IFRS-compliant monthly statements</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Draftworx reporting</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Management analysis</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Enterprise</h3>
              <p className="text-gray-600 mb-6">Comprehensive analysis</p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">All Professional features</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Detailed analysis & insights</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">Ad-hoc custom reports</span>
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Financial Reporting Questions</h2>
          <div className="space-y-4">
            {financialReportingFaqs.map((faq, index) => (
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
          <h2 className="text-4xl font-bold mb-6">Get Professional Financial Statements</h2>
          <p className="text-xl text-white/90 mb-8">
            Let us handle financial reporting so you can focus on your business.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </main>
  );
}
