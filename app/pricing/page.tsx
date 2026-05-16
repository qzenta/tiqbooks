"use client";

import Link from "next/link";
import { Check, X, HelpCircle } from "lucide-react";
import { useState } from "react";

const pricingTiers = [
  {
    name: "Starter",
    description: "Perfect for solopreneurs and freelancers",
    monthlyPrice: "₵1,500",
    annualPrice: "₵16,500",
    popular: false,
    cta: "Get Started",
    features: {
      "Bookkeeping Services": ["Daily transaction recording", "Weekly reconciliation", "Monthly bank reconciliation"],
      "Tax & Compliance": ["Annual VAT returns (if applicable)", "Basic tax advisory"],
      "RGD Filings": false,
      "Payroll Management": false,
      "Financial Reporting": ["Basic monthly reports", "Annual financial summary"],
      "Advisory Services": ["Quarterly business review"],
      "Support Level": ["Email support", "Business hours response"],
      "Software Access": ["QuickBooks Online access", "Basic reporting tools"],
    },
  },
  {
    name: "Professional",
    description: "Ideal for growing SMEs and small companies",
    monthlyPrice: "₵3,500",
    annualPrice: "₵38,500",
    popular: true,
    cta: "Choose Plan",
    features: {
      "Bookkeeping Services": ["Daily transaction recording", "Weekly reconciliation", "Bi-weekly bank reconciliation", "Chart of accounts optimization"],
      "Tax & Compliance": ["VAT returns (quarterly/annual)", "CIT preparation and filing", "PIT management", "Tax clearance support"],
      "RGD Filings": ["Annual Returns filing", "Basic company secretarial support"],
      "Payroll Management": ["Monthly payroll processing (up to 20 employees)", "SSNIT/PAYE calculations", "Payslip generation"],
      "Financial Reporting": ["Monthly financial statements", "IFRS compliant reports", "Management reports with analysis"],
      "Advisory Services": ["Monthly business review", "Cashflow forecasting", "Budget preparation"],
      "Support Level": ["Email and phone support", "Priority response (24 hours)"],
      "Software Access": ["QuickBooks Online access", "Draftworx financial reporting", "Advanced reporting and analytics"],
    },
  },
  {
    name: "Enterprise",
    description: "Complete solution for established companies",
    monthlyPrice: "₵7,500",
    annualPrice: "₵82,500",
    popular: false,
    cta: "Get Custom Quote",
    features: {
      "Bookkeeping Services": ["Daily transaction recording", "Real-time reconciliation", "Advanced audit trail", "Custom reporting"],
      "Tax & Compliance": ["VAT returns (all schedules)", "CIT/PIT comprehensive management", "Tax audit support", "Tax planning strategy"],
      "RGD Filings": ["Annual Returns with compliance monitoring", "Full company secretarial services", "Act 992 compliance management", "Board resolution preparation"],
      "Payroll Management": ["Monthly payroll processing (unlimited employees)", "SSNIT/PAYE advanced management", "Statutory deductions compliance", "Payroll analytics and reporting"],
      "Financial Reporting": ["Monthly/weekly financial statements", "IFRS compliant reports", "Detailed management reports", "Ad-hoc analysis"],
      "Advisory Services": ["Weekly business review", "Strategic financial planning", "Investment advisory", "Expansion support"],
      "Support Level": ["Dedicated account manager", "Phone, email, WhatsApp support", "Same-day response"],
      "Software Access": ["QuickBooks Online + Desktop", "Draftworx professional suite", "Sage/Xero integration", "Custom integrations available"],
    },
  },
];

const pricingFaqs = [
  {
    question: "Can I switch plans anytime?",
    answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.",
  },
  {
    question: "Do you offer monthly or annual billing?",
    answer: "Both! We offer flexible monthly billing or annual plans with a 10% discount when you pay annually.",
  },
  {
    question: "What's included in support?",
    answer: "All plans include email support. Professional includes priority phone support. Enterprise includes a dedicated account manager with 24/7 availability.",
  },
  {
    question: "Can I add services not in my plan?",
    answer: "Absolutely. You can add services à la carte or upgrade to a higher tier that includes them. Contact us for custom pricing.",
  },
  {
    question: "Do you offer discounts for annual contracts?",
    answer: "Yes! Annual plans save you 10% compared to monthly billing. Multi-year contracts can be negotiated for additional savings.",
  },
  {
    question: "What if my business needs change?",
    answer: "We understand that businesses evolve. You can upgrade, downgrade, or customize your plan at any time. We also offer custom Enterprise plans.",
  },
  {
    question: "Is there a setup fee?",
    answer: "No hidden fees. The pricing shown is all-inclusive. We may charge a one-time setup fee only for data migration or system integration (optional).",
  },
  {
    question: "Do you offer free trials?",
    answer: "We offer a 2-week free trial for new clients. Contact us to discuss your needs and get started with a trial.",
  },
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-90"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 to-navy-900/50" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Transparent Pricing
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Simple, flexible pricing tiers designed for businesses at every stage. All pricing in Ghanaian Cedis (GHS ₵).
            </p>
          </div>
        </div>
      </section>

      {/* Billing Toggle */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-navy-900 mb-6">Choose Your Billing Cycle</h2>
          <div className="inline-flex bg-white rounded-lg border-2 border-gray-200 p-1">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-8 py-2 rounded font-semibold transition-all ${
                billingCycle === "monthly"
                  ? "bg-navy-900 text-white"
                  : "text-navy-900 hover:bg-gray-50"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-8 py-2 rounded font-semibold transition-all ${
                billingCycle === "annual"
                  ? "bg-navy-900 text-white"
                  : "text-navy-900 hover:bg-gray-50"
              }`}
            >
              Annual <span className="text-green-600 font-bold">-10%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl overflow-hidden transition-all ${
                  tier.popular
                    ? "ring-2 ring-navy-900 shadow-2xl md:scale-105"
                    : "shadow-lg hover:shadow-xl"
                } bg-white`}
              >
                {tier.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-navy-900 text-white py-2 text-center font-bold text-sm">
                    MOST POPULAR
                  </div>
                )}
                <div className={`p-8 ${tier.popular ? "pt-16" : ""}`}>
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">{tier.name}</h3>
                  <p className="text-gray-600 text-sm mb-6">{tier.description}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-navy-900">
                      {billingCycle === "monthly" ? tier.monthlyPrice : tier.annualPrice}
                    </span>
                    <span className="text-gray-600 ml-2">
                      {billingCycle === "monthly" ? "/month" : "/year"}
                    </span>
                  </div>

                  <Link
                    href="/contact"
                    className={`block w-full py-3 rounded-lg font-semibold text-center transition-all mb-8 ${
                      tier.popular
                        ? "bg-navy-900 text-white hover:bg-navy-800"
                        : "bg-gray-100 text-navy-900 hover:bg-gray-200"
                    }`}
                  >
                    {tier.cta}
                  </Link>

                  <div className="space-y-3 text-sm">
                    <p className="font-semibold text-navy-900 mb-4">Features included:</p>
                    {Object.entries(tier.features).map(([category, items]) => (
                      <div key={category}>
                        {items === false ? (
                          <div className="flex items-center space-x-3 text-gray-500">
                            <X className="w-5 h-5 flex-shrink-0" />
                            <span>{category}</span>
                          </div>
                        ) : Array.isArray(items) ? (
                          <>
                            <p className="font-semibold text-navy-900 mt-4 mb-2">{category}</p>
                            {items.map((item) => (
                              <div key={item} className="flex items-start space-x-3 text-gray-700 ml-0">
                                <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                                <span className="text-xs">{item}</span>
                              </div>
                            ))}
                          </>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">
            Detailed Feature Comparison
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Features</th>
                  <th className="px-6 py-4 text-center font-semibold">Starter</th>
                  <th className="px-6 py-4 text-center font-semibold">Professional</th>
                  <th className="px-6 py-4 text-center font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {/* Bookkeeping Services */}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td colSpan={4} className="px-6 py-3 font-bold text-navy-900 text-sm">
                    Bookkeeping Services
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Transaction Recording</td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Reconciliation Frequency</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Weekly</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Bi-weekly</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Real-time</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Chart of Accounts Setup</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* Tax & Compliance */}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td colSpan={4} className="px-6 py-3 font-bold text-navy-900 text-sm">
                    Tax & Compliance
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">VAT Returns</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Annual only</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Quarterly/Annual</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">All schedules</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">CIT/PIT Management</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Tax Clearance Support</td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Tax Planning & Strategy</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* RGD Filings */}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td colSpan={4} className="px-6 py-3 font-bold text-navy-900 text-sm">
                    RGD Filings
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Annual Returns Filing (Act 992)</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Company Secretarial Services</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Basic</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Full</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Statutory Compliance Monitoring</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* Payroll Management */}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td colSpan={4} className="px-6 py-3 font-bold text-navy-900 text-sm">
                    Payroll Management
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Payroll Processing</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Up to 20 employees</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Unlimited</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">SSNIT/PAYE Management</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Payroll Analytics & Reporting</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* Financial Reporting */}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td colSpan={4} className="px-6 py-3 font-bold text-navy-900 text-sm">
                    Financial Reporting
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Monthly Reports</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Basic</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">IFRS Compliant</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">IFRS Compliant</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Management Reports with Analysis</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Ad-hoc Analysis</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* Advisory Services */}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td colSpan={4} className="px-6 py-3 font-bold text-navy-900 text-sm">
                    Advisory Services
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Business Review Frequency</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Quarterly</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Monthly</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Weekly</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Cashflow Forecasting</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Strategic Financial Planning</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* Support Level */}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td colSpan={4} className="px-6 py-3 font-bold text-navy-900 text-sm">
                    Support Level
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Support Channels</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Email only</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Email & Phone</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">24/7 Access</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Response Time</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Business hours</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">24 hours</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-600">Same day</td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Account Manager</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* Software Access */}
                <tr className="border-t border-gray-200 bg-gray-50">
                  <td colSpan={4} className="px-6 py-3 font-bold text-navy-900 text-sm">
                    Software Access
                  </td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">QuickBooks Online</td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Draftworx Integration</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Sage/Xero Integration</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-t border-gray-200">
                  <td className="px-6 py-3 text-gray-700">Custom Integrations</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">
            Frequently Asked Questions About Pricing
          </h2>

          <div className="space-y-4">
            {pricingFaqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <span className="font-semibold text-navy-900 text-left flex-1">{faq.question}</span>
                  <HelpCircle
                    className={`w-5 h-5 text-navy-900 flex-shrink-0 ml-4 transition-transform ${
                      expandedFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedFaq === index && (
                  <div className="px-6 py-4 bg-white border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Enterprise Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-navy-900 mb-6">Need a Custom Plan?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Our Enterprise pricing is a starting point. We can customize packages based on your specific needs,
            company size, and services required. Get in touch for a personalized quote.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/contact"
              className="inline-block bg-navy-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-navy-800 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Request Custom Quote
            </Link>
            <Link
              href="/services"
              className="inline-block bg-white text-navy-900 border-2 border-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-white/90 mb-8">
            Choose your plan above or contact us to discuss which tier is right for your business.
            We offer a 2-week free trial for new clients.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </main>
  );
}
