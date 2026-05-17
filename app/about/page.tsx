import { Metadata } from "next";
import Link from "next/link";
import { Target, Code, CheckCircle } from "lucide-react";
import { SiQuickbooks, SiSage, SiXero } from "react-icons/si";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Tiqbooks - Precision Accounting for Ghana",
  description: "Learn about Tiqbooks' commitment to Ghana's business growth. Expert accounting services powered by Draftworx, QuickBooks, Sage, and Xero.",
};

export default function AboutPage() {
  return (
    <main className="pt-16">
      {/* Hero Banner with photo */}
      <section className="relative h-80 md:h-[420px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,45,20,0.72)" }} />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}>
              About Tiqbooks
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Precision accounting services dedicated to empowering Ghana&apos;s growing businesses
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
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
                {[
                  { title: "Local Expertise", body: "Deep understanding of Ghana's regulatory environment, GRA requirements, and business culture." },
                  { title: "Global Standards", body: "Applying IFRS standards and international best practices to every engagement." },
                  { title: "Client-Centric", body: "Tailored solutions designed to meet your unique business needs at a price that works for you." },
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <p className="text-gray-700">
                      <strong className="text-navy-900">{item.title}:</strong> {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            {/* Photo panel */}
            <div className="rounded-xl overflow-hidden shadow-xl h-80 md:h-96">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Software Excellence Section */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-white">Software Excellence</h2>
            </div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              We leverage industry-leading accounting software to deliver accurate, efficient,
              and compliant financial solutions for your business.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                icon: FileText,
                name: "Draftworx",
                color: "text-blue-300",
                bg: "bg-blue-900/40",
                features: ["IFRS-compliant statements", "Automated report generation", "Comprehensive analysis"],
              },
              {
                icon: SiQuickbooks,
                name: "QuickBooks",
                color: "text-green-300",
                bg: "bg-green-900/40",
                features: ["Real-time financial tracking", "Automated bank reconciliation", "Comprehensive reporting"],
              },
              {
                icon: SiSage,
                name: "Sage",
                color: "text-purple-300",
                bg: "bg-purple-900/40",
                features: ["Advanced payroll", "Multi-currency support", "Scalable for growth"],
              },
              {
                icon: SiXero,
                name: "Xero",
                color: "text-blue-300",
                bg: "bg-sky-900/40",
                features: ["Online invoicing", "Bank feeds automation", "Real-time collaboration"],
              },
            ].map((sw) => {
              const Icon = sw.icon;
              return (
                <div key={sw.name} className={`${sw.bg} border border-white/10 p-6 rounded-xl hover:border-green-500 transition-colors`}>
                  <Icon className={`w-10 h-10 ${sw.color} mb-4`} />
                  <h3 className="text-xl font-bold text-white mb-3">{sw.name}</h3>
                  <ul className="space-y-2 text-sm text-white/70">
                    {sw.features.map((f) => (
                      <li key={f} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Our Leadership</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the team driving Tiqbooks&apos; commitment to excellence in Ghana&apos;s financial services sector
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
              <div
                className="h-40 w-full"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80')",
                  backgroundSize: "cover",
                  backgroundPosition: "center 30%",
                }}
              />
              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-gradient-to-br from-green-700 to-green-500 rounded-full flex items-center justify-center -mt-16 border-4 border-white shadow-lg">
                      <span className="text-3xl font-bold text-white">TQ</span>
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold text-navy-900 mb-1">Founder &amp; Lead Accountant</h3>
                    <p className="text-green-600 font-semibold mb-3">Ghana Tax &amp; Compliance Expert</p>
                    <p className="text-gray-700 leading-relaxed">
                      With extensive experience in Ghana&apos;s financial landscape, our founder brings
                      deep expertise in GRA tax compliance, RGD secretarial services, payroll management,
                      and IFRS-compliant financial reporting. Committed to helping SMEs and corporates navigate
                      Ghana&apos;s regulatory environment with confidence and precision.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3 justify-center md:justify-start">
                      {["GRA Compliance", "RGD Secretarial", "IFRS Reporting", "Payroll Expert"].map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-green-50 text-green-700 text-sm font-semibold rounded-full border border-green-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Partner With Us?</h2>
          <p className="text-xl text-white/90 mb-8">
            Let&apos;s discuss how Tiqbooks can support your business growth with precision accounting services.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-green-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
