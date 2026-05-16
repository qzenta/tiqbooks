"use client";

import Link from "next/link";
import { Users, CheckCircle, DollarSign, HelpCircle } from "lucide-react";
import { useState } from "react";

const payrollFaqs = [
  {
    question: "What is SSNIT and why do we need it?",
    answer: "SSNIT (Social Security and National Insurance Trust) is Ghana's pension and national insurance scheme. Employers must contribute Tier 1 (5.5%) and employees contribute Tier 1 (5%). It's mandatory for compliance.",
  },
  {
    question: "What is PAYE?",
    answer: "PAYE (Pay As You Earn) is income tax withheld from employee salaries. The amount depends on income level and personal relief. Employers must calculate, withhold, and remit monthly to GRA.",
  },
  {
    question: "How many employees can your system handle?",
    answer: "All our plans scale with your business. Starter handles up to 5, Professional up to 20, and Enterprise unlimited employees with advanced analytics.",
  },
  {
    question: "What happens if we get payroll wrong?",
    answer: "Incorrect SSNIT/PAYE contributions result in GRA penalties and employee disputes. We ensure accurate calculations and timely remittance to avoid these issues.",
  },
  {
    question: "Can employees access their payslips online?",
    answer: "Yes. Our Professional and Enterprise plans include online payslip access where employees can view pay details anytime, reducing administrative burden.",
  },
  {
    question: "Do you handle different wage rates and deductions?",
    answer: "Absolutely. We manage salary variations, overtime, bonuses, loan deductions, insurance, and other custom deductions for each employee.",
  },
];

export default function PayrollManagementPage() {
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
              Professional Payroll Management
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Accurate, compliant payroll processing for businesses of any size.
              SSNIT, PAYE, and employee management—all handled seamlessly.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">Payroll Made Simple</h2>
              <p className="text-lg text-gray-600 mb-4">
                Payroll is one of your most critical operations. Errors lead to unhappy employees,
                GRA penalties, and compliance headaches.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We handle every aspect of payroll: calculations, deductions, statutory compliance,
                employee records, and monthly remittance to authorities. Your team focuses on business;
                we handle the numbers.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Monthly salary calculations</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">SSNIT and PAYE processing</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Payslip generation and distribution</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Employee records and reports</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center h-96">
              <Users className="w-48 h-48 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">What We Handle</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4 flex items-center">
                <DollarSign className="w-6 h-6 mr-3 text-green-600" />
                Salary Calculations
              </h3>
              <p className="text-gray-600 mb-4">
                Accurate salary processing based on contracts, wage rates, allowances,
                bonuses, and overtime. We handle complex wage structures.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Monthly salary calculations</li>
                <li>• Overtime and bonuses</li>
                <li>• Allowances (transport, housing, etc.)</li>
                <li>• Variable wage rates per employee</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4 flex items-center">
                <DollarSign className="w-6 h-6 mr-3 text-green-600" />
                SSNIT & PAYE Management
              </h3>
              <p className="text-gray-600 mb-4">
                Statutory withholdings processed accurately and remitted on time.
                Full compliance with Ghana Revenue Authority.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• SSNIT Tier 1 & 2 calculations</li>
                <li>• PAYE withholding and filing</li>
                <li>• Monthly GRA remittance</li>
                <li>• Compliance reporting</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4 flex items-center">
                <DollarSign className="w-6 h-6 mr-3 text-green-600" />
                Deductions & Records
              </h3>
              <p className="text-gray-600 mb-4">
                Employee deductions, loans, insurance, and other withholdings
                are processed accurately and documented.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Employee loan deductions</li>
                <li>• Insurance premium withholding</li>
                <li>• Custom deductions</li>
                <li>• Employee records maintenance</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-navy-900 mb-4 flex items-center">
                <DollarSign className="w-6 h-6 mr-3 text-green-600" />
                Payslips & Reports
              </h3>
              <p className="text-gray-600 mb-4">
                Professional payslips, employee portals, and management reports
                for full payroll visibility.
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Automated payslip generation</li>
                <li>• Employee online access</li>
                <li>• Monthly payroll reports</li>
                <li>• Year-end tax certificates</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Our Monthly Payroll Process</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: "1", title: "Data", desc: "Collect employee data" },
              { step: "2", title: "Calculate", desc: "Process salaries & deductions" },
              { step: "3", title: "Verify", desc: "QA all calculations" },
              { step: "4", title: "Generate", desc: "Create payslips" },
              { step: "5", title: "Remit", desc: "Pay GRA & SSNIT" },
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Benefits of Professional Payroll</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Employee Satisfaction", desc: "Accurate, timely pay builds trust and improves retention." },
              { title: "GRA Compliance", desc: "Correct PAYE withholding and remittance every month." },
              { title: "SSNIT Accuracy", desc: "Proper contributions protect employee retirement benefits." },
              { title: "Audit Ready", desc: "Complete documentation for any GRA or labor audit." },
              { title: "Time Savings", desc: "No more manual spreadsheets—we handle everything." },
              { title: "Scalability", desc: "Grow from 5 to 500+ employees without changing systems." },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg">
                <h3 className="font-semibold text-navy-900 mb-3 flex items-center">
                  <Users className="w-5 h-5 mr-3 text-green-600" />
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Payroll in Our Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Starter</h3>
              <p className="text-gray-600 mb-6">No payroll included</p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-400">✗</span>
                  <span className="text-gray-700">Available as add-on service</span>
                </li>
              </ul>
            </div>

            <div className="bg-navy-900 text-white rounded-lg p-8 shadow-xl ring-2 ring-navy-900">
              <div className="text-sm font-bold text-green-400 mb-2">POPULAR</div>
              <h3 className="text-xl font-bold mb-4">Professional</h3>
              <p className="text-gray-300 mb-6">Up to 20 employees</p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Monthly processing</span>
                </li>
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>SSNIT/PAYE management</span>
                </li>
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Payslip generation</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-4">Enterprise</h3>
              <p className="text-gray-600 mb-6">Unlimited employees</p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">All Professional features</span>
                </li>
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Advanced analytics & reports</span>
                </li>
                <li className="flex items-start space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Custom integrations</span>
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
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Payroll Questions</h2>
          <div className="space-y-4">
            {payrollFaqs.map((faq, index) => (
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
          <h2 className="text-4xl font-bold mb-6">Streamline Your Payroll Today</h2>
          <p className="text-xl text-white/90 mb-8">
            From 5 employees to 500+, we scale with your business.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl"
          >
            Get Started With Payroll
          </Link>
        </div>
      </section>
    </main>
  );
}
