"use client";

import Link from "next/link";
import { BookOpen, CheckCircle, TrendingUp, HelpCircle } from "lucide-react";
import { useState } from "react";

const bookkeepingFaqs = [
  {
    question: "What's the difference between bookkeeping and accounting?",
    answer: "Bookkeeping is the day-to-day recording of financial transactions. Accounting uses that bookkeeping data to analyze, summarize, and report on financial performance. We handle both.",
  },
  {
    question: "How often will you reconcile my accounts?",
    answer: "Starter plans include weekly reconciliation, Professional plans include bi-weekly, and Enterprise includes real-time reconciliation. You choose what works for your business.",
  },
  {
    question: "Do you provide bank reconciliation?",
    answer: "Yes, all packages include bank reconciliation to ensure your records match your bank statements. This is a critical control to catch errors and fraud.",
  },
  {
    question: "Which accounting software do you use?",
    answer: "We primarily use QuickBooks Online and Sage, both industry-leading platforms. We can also work with Xero or integrate with your existing systems.",
  },
  {
    question: "Can I access my records anytime?",
    answer: "Yes, all clients get access to their accounting software (QuickBooks Online) so you can view transactions and reports anytime from anywhere.",
  },
  {
    question: "How do you handle multiple currencies or transactions?",
    answer: "We're experienced with Ghana-based businesses that may transact in GHS, USD, and other currencies. Our software handles multi-currency transactions seamlessly.",
  },
];

export default function BookkeepingPage() {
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
              Professional Bookkeeping Services
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Accurate financial records are the foundation of every successful business.
              We handle your bookkeeping so you can focus on growing your business.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">What We Do</h2>
              <p className="text-lg text-gray-600 mb-4">
                Bookkeeping is the systematic recording of all your business's financial transactions.
                From invoice to receipt, we capture every transaction accurately and organize it properly
                in your accounting system.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We use industry-leading software like QuickBooks and Sage to ensure accuracy, efficiency,
                and real-time visibility into your finances. Our services are compliant with ICAG standards
                and Ghanaian tax requirements.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Daily transaction recording</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Regular bank reconciliation</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Chart of accounts management</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Financial reports & summaries</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center h-96">
              <BookOpen className="w-48 h-48 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Our Bookkeeping Process</h2>
          <div className="grid md:grid-cols-5 gap-4 mb-8">
            {[
              { step: "1", title: "Collection", desc: "Gather invoices, receipts, bank statements" },
              { step: "2", title: "Categorization", desc: "Classify transactions correctly" },
              { step: "3", title: "Recording", desc: "Enter data into accounting software" },
              { step: "4", title: "Reconciliation", desc: "Match records to bank statements" },
              { step: "5", title: "Reporting", desc: "Generate monthly financial reports" },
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
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Benefits of Professional Bookkeeping</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Accurate Financial Picture", desc: "Know exactly where you stand financially at any time with up-to-date records." },
              { title: "Tax Compliance", desc: "Properly organized records make tax filing easier and help you avoid penalties." },
              { title: "Informed Decisions", desc: "Use accurate financial data to make better business decisions." },
              { title: "Audit Trail", desc: "Every transaction is documented and traceable for accountability and fraud prevention." },
              { title: "Time Savings", desc: "Focus on your business while we handle the paperwork." },
              { title: "Reduced Stress", desc: "Let professionals handle your finances so you can sleep better at night." },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold text-navy-900 mb-3 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-3 text-green-600" />
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Bookkeeping in Our Pricing Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-navy-900 mb-4">Starter</h3>
              <p className="text-4xl font-bold text-navy-900 mb-2">₵1,500<span className="text-sm text-gray-600">/month</span></p>
              <p className="text-gray-600 mb-6">Ideal for solopreneurs & freelancers</p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Daily transaction recording</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Weekly reconciliation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Monthly reports</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">QuickBooks access</span>
                </li>
              </ul>
              <Link href="/contact" className="w-full block text-center bg-gray-100 text-navy-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
                Get Started
              </Link>
            </div>

            <div className="bg-navy-900 text-white rounded-lg p-8 shadow-2xl md:scale-105 relative">
              <div className="absolute -top-4 left-0 right-0 text-center">
                <span className="bg-green-600 text-white px-4 py-1 rounded-full text-sm font-bold">POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 mt-4">Professional</h3>
              <p className="text-4xl font-bold mb-2">₵3,500<span className="text-sm text-gray-300">/month</span></p>
              <p className="text-gray-300 mb-6">Perfect for growing SMEs</p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>All Starter features</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Bi-weekly reconciliation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Chart of accounts setup</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Draftworx reporting</span>
                </li>
              </ul>
              <Link href="/contact" className="w-full block text-center bg-white text-navy-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
                Choose Plan
              </Link>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-navy-900 mb-4">Enterprise</h3>
              <p className="text-4xl font-bold text-navy-900 mb-2">₵7,500<span className="text-sm text-gray-600">/month</span></p>
              <p className="text-gray-600 mb-6">For established companies</p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">All Professional features</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Real-time reconciliation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Advanced audit trail</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Custom reporting</span>
                </li>
              </ul>
              <Link href="/contact" className="w-full block text-center bg-navy-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-navy-800">
                Get Custom Quote
              </Link>
            </div>
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Want to see all pricing options?</p>
            <Link href="/pricing" className="text-navy-900 font-semibold hover:underline">
              View Complete Pricing Page →
            </Link>
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 border-l-4 border-navy-900 p-8 rounded-r-lg">
            <h3 className="text-2xl font-bold text-navy-900 mb-4">Client Success Story</h3>
            <h4 className="font-semibold text-navy-900 mb-2">Kumasi Imports Ltd</h4>
            <p className="text-gray-700 mb-4">
              <strong>Challenge:</strong> Kumasi Imports was manually tracking invoices and receipts in spreadsheets.
              They had no clear picture of their finances and struggled during tax season.
            </p>
            <p className="text-gray-700 mb-4">
              <strong>Solution:</strong> We set up QuickBooks Online, migrated their historical data, and began providing
              weekly bookkeeping and monthly reconciliation as part of our Professional plan.
            </p>
            <p className="text-gray-700">
              <strong>Results:</strong> Within 3 months, they had accurate monthly reports, significantly reduced tax
              preparation time, and made better decisions using real financial data. Tax filing was completed 2 weeks earlier.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">
            Bookkeeping Questions
          </h2>

          <div className="space-y-4">
            {bookkeepingFaqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-navy-900 text-left flex-1">{faq.question}</span>
                  <HelpCircle
                    className={`w-5 h-5 text-navy-900 flex-shrink-0 ml-4 transition-transform ${
                      expandedFaq === index ? "rotate-180" : ""
                    }`}
                  />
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
          <h2 className="text-4xl font-bold mb-6">Ready to Take Control of Your Finances?</h2>
          <p className="text-xl text-white/90 mb-8">
            Start with a 2-week free trial. No credit card required.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/contact"
              className="inline-block bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Get Started
            </Link>
            <Link
              href="/pricing"
              className="inline-block border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition-all"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
