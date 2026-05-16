"use client";

import Link from "next/link";
import { TrendingUp, CheckCircle, BarChart3, HelpCircle } from "lucide-react";
import { useState } from "react";

const advisoryFaqs = [
  {
    question: "What is business advisory?",
    answer: "Business advisory is professional guidance on financial strategy, cashflow management, budgeting, and business planning. We help you make informed decisions to improve profitability and growth.",
  },
  {
    question: "How can advisory services improve my business?",
    answer: "We analyze your financial position, identify growth opportunities, optimize cashflow, reduce inefficiencies, and provide strategic recommendations tailored to your business goals.",
  },
  {
    question: "What is cashflow forecasting?",
    answer: "Cashflow forecasting predicts future cash inflows and outflows. It helps you plan for shortfalls, manage working capital, and avoid liquidity crises.",
  },
  {
    question: "How does MoMo integration consulting work?",
    answer: "We help you integrate MTN Mobile Money payment systems into your business operations. This enables faster collections, reduces handling cash, and improves payment tracking.",
  },
  {
    question: "Do you help with business expansion planning?",
    answer: "Yes. We develop expansion strategies, analyze financial feasibility, project costs and returns, and help you identify funding options for growth initiatives.",
  },
  {
    question: "How often should we review our financial strategy?",
    answer: "We recommend quarterly reviews to monitor progress against budget, assess changing business conditions, and adjust strategies as needed.",
  },
];

export default function AdvisoryPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-90"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 to-navy-900/50" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Strategic Business Advisory Services
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Build a stronger business with expert financial strategy, cashflow planning,
              and growth advisory tailored to your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Strategic Guidance for Growth</h2>
              <p className="text-lg text-gray-600 mb-4">
                Many businesses struggle with financial planning, cashflow management, and strategic decision-making.
                Without clear direction, growth becomes difficult and risks increase.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our advisory services provide the strategic guidance your business needs.
                We help you plan ahead, optimize operations, and make confident decisions that drive growth and profitability.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Cashflow forecasting and management</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Business budgeting and planning</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Financial performance analysis</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Growth and expansion advisory</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center h-96">
              <TrendingUp className="w-48 h-48 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Advisory Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Advisory Services We Provide</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Cashflow Management</h3>
              <p className="text-gray-600 mb-4">
                Manage your business's lifeblood. We monitor cash movements, identify bottlenecks,
                and implement strategies to optimize working capital.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Monthly cashflow analysis</li>
                <li>• Working capital optimization</li>
                <li>• Receivables & payables management</li>
                <li>• Liquidity planning</li>
                <li>• Cashflow improvement strategies</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Cashflow Forecasting</h3>
              <p className="text-gray-600 mb-4">
                Predict future cash positions 3-12 months ahead. Forecasting helps you plan investments,
                manage debt, and avoid cash crises.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• 3, 6, and 12-month forecasts</li>
                <li>• Scenario planning</li>
                <li>• Seasonal adjustment</li>
                <li>• Sensitivity analysis</li>
                <li>• Forecast monitoring & updates</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Budget Preparation & Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Set realistic budgets based on your business performance and goals.
                We monitor actuals against budget and help you stay on track.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Annual budget development</li>
                <li>• Budget-to-actual reviews</li>
                <li>• Variance analysis</li>
                <li>• Budget reforecasting</li>
                <li>• Cost control recommendations</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Financial Performance Analysis</h3>
              <p className="text-gray-600 mb-4">
                Understand how your business is performing. We analyze profitability, efficiency,
                growth trends, and compare you to industry benchmarks.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Profitability analysis</li>
                <li>• KPI tracking and reporting</li>
                <li>• Ratio analysis</li>
                <li>• Industry benchmarking</li>
                <li>• Trend analysis & insights</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Business Planning & Strategy</h3>
              <p className="text-gray-600 mb-4">
                Develop comprehensive business plans with financial projections.
                We help translate your vision into actionable financial strategy.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Business plan development</li>
                <li>• Strategic financial planning</li>
                <li>• 3-5 year projections</li>
                <li>• Break-even analysis</li>
                <li>• Market and competitive analysis</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4">MoMo Integration & Digital Payments</h3>
              <p className="text-gray-600 mb-4">
                Integrate MTN Mobile Money into your business. We advise on payment systems,
                collection efficiency, and payment data integration.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• MTN MoMo setup & configuration</li>
                <li>• Payment system selection</li>
                <li>• Collection process optimization</li>
                <li>• Transaction reconciliation</li>
                <li>• Fee structure analysis</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Our Advisory Process</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { step: "1", title: "Analysis", desc: "Assess current position" },
              { step: "2", title: "Planning", desc: "Develop strategy" },
              { step: "3", title: "Implementation", desc: "Execute recommendations" },
              { step: "4", title: "Monitoring", desc: "Track & optimize" },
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Benefits of Business Advisory</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Improved Cashflow", desc: "Better cash management means you can invest confidently and avoid liquidity problems." },
              { title: "Informed Decision-Making", desc: "Make strategic decisions based on solid financial analysis, not guesswork." },
              { title: "Reduced Risk", desc: "Identify financial risks early and implement safeguards to protect your business." },
              { title: "Faster Growth", desc: "Strategic planning and resource optimization accelerate your path to growth targets." },
              { title: "Cost Control", desc: "Identify inefficiencies and implement cost savings without sacrificing quality." },
              { title: "Confidence & Control", desc: "Know your financial position and have confidence in your business strategy." },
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Advisory Services in Our Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Starter</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Quarterly financial review</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Basic advisory guidance</span>
                </li>
              </ul>
            </div>

            <div className="bg-navy-900 text-white rounded-lg p-8 shadow-xl ring-2 ring-navy-900">
              <div className="text-sm font-bold text-green-400 mb-2">RECOMMENDED</div>
              <h3 className="text-xl font-bold mb-4">Professional</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Monthly cashflow monitoring</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Annual cashflow forecasting</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Budget preparation & monitoring</span>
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
                  <span className="text-gray-700">Quarterly strategic advisory</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Custom growth & expansion planning</span>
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Advisory Questions</h2>
          <div className="space-y-4">
            {advisoryFaqs.map((faq, index) => (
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
          <h2 className="text-4xl font-bold mb-6">Ready to Build Your Strategy</h2>
          <p className="text-xl text-white/90 mb-8">
            Let's work together to optimize your finances and accelerate growth.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl"
          >
            Schedule an Advisory Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
