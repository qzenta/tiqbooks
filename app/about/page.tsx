import { Metadata } from "next";
import Link from "next/link";
import { Target, Code, CheckCircle } from "lucide-react";
import { SiQuickbooks, SiSage } from "react-icons/si";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Tiqbooks - Precision Accounting for Ghana",
  description: "Learn about Tiqbooks' commitment to Ghana's business growth. Expert accounting services powered by Draftworx, QuickBooks, and Sage.",
};

export default function AboutPage() {
  return (
    <main className="pt-16">
      {/* Hero Section with Banner */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-90"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1511578314322-379afb476865?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 to-navy-900/50" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About Tiqbooks
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Precision accounting services dedicated to empowering Ghana&apos;s growing businesses
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-navy-900">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Tiqbooks, we are committed to empowering Ghana&apos;s growing businesses 
                through precision accounting, strategic financial guidance, and unwavering 
                compliance support. We believe that every SME and corporate entity deserves 
                access to world-class financial services that drive sustainable growth.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our mission extends beyond numbers and spreadsheets. We are dedicated partners 
                in your business journey, providing the financial clarity and strategic insights 
                needed to navigate Ghana&apos;s dynamic economic landscape with confidence.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-navy-900 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">
                    <strong className="text-navy-900">Local Expertise:</strong> Deep understanding 
                    of Ghana&apos;s regulatory environment and business culture
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-navy-900 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">
                    <strong className="text-navy-900">Global Standards:</strong> Adhering to ICAG 
                    standards and international best practices
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-navy-900 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">
                    <strong className="text-navy-900">Client-Centric:</strong> Tailored solutions 
                    designed to meet your unique business needs
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-navy-50 to-white p-8 rounded-xl border border-navy-100">
              <div className="aspect-video bg-navy-900/5 rounded-lg flex items-center justify-center">
                <Target className="w-24 h-24 text-navy-900/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Software Excellence Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-navy-900">Software Excellence</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We leverage industry-leading accounting software to deliver accurate, efficient, 
              and compliant financial solutions for your business.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Draftworx */}
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-3">Draftworx</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Professional financial reporting software for IFRS-compliant statements. 
                Draftworx enables us to deliver comprehensive financial reports with precision 
                and efficiency.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-navy-900 flex-shrink-0 mt-0.5" />
                  <span>IFRS-compliant financial statements</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-navy-900 flex-shrink-0 mt-0.5" />
                  <span>Automated report generation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-navy-900 flex-shrink-0 mt-0.5" />
                  <span>Comprehensive financial analysis</span>
                </li>
              </ul>
            </div>

            {/* QuickBooks */}
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <SiQuickbooks className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-3">QuickBooks</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Industry-standard accounting software for seamless bookkeeping and financial 
                management. QuickBooks provides real-time insights into your business finances.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-navy-900 flex-shrink-0 mt-0.5" />
                  <span>Real-time financial tracking</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-navy-900 flex-shrink-0 mt-0.5" />
                  <span>Automated bank reconciliation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-navy-900 flex-shrink-0 mt-0.5" />
                  <span>Comprehensive reporting tools</span>
                </li>
              </ul>
            </div>

            {/* Sage */}
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <SiSage className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-3">Sage</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Powerful accounting solution trusted by businesses worldwide. Sage offers 
                robust features for comprehensive financial management and compliance.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-navy-900 flex-shrink-0 mt-0.5" />
                  <span>Advanced bookkeeping capabilities</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-navy-900 flex-shrink-0 mt-0.5" />
                  <span>Multi-currency support</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-navy-900 flex-shrink-0 mt-0.5" />
                  <span>Scalable for growing businesses</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">
              Our Leadership
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the team driving Tiqbooks&apos; commitment to excellence in Ghana&apos;s financial services sector
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 border border-gray-100">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-navy-900 to-navy-800 rounded-full flex items-center justify-center">
                    <span className="text-4xl font-bold text-white">TQ</span>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">
                    Founder & Lead Accountant
                  </h3>
                  <p className="text-lg text-gray-600 mb-4">
                    ICAG Certified | Expert in Ghana Tax & Compliance
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    With extensive experience in Ghana&apos;s financial landscape, our founder brings 
                    deep expertise in GRA tax compliance, RGD secretarial services, and modern accounting 
                    practices. Committed to helping SMEs and corporates navigate Ghana&apos;s regulatory 
                    environment with confidence and precision.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-navy-900" />
                      <span>ICAG Member</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-navy-900" />
                      <span>GRA Certified</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-navy-900" />
                      <span>RGD Expert</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Partner With Us?</h2>
          <p className="text-xl text-white/90 mb-8">
            Let&apos;s discuss how Tiqbooks can support your business growth with precision accounting services.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 min-h-[44px] min-w-[140px] flex items-center justify-center"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
