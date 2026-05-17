import { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  FileText,
  Building2,
  Receipt,
  Users,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services | Tiqbooks - Accounting, Tax & RGD Services in Ghana",
  description: "Comprehensive accounting services including bookkeeping, tax compliance, RGD filings, payroll management, and financial advisory for Ghanaian businesses.",
};

const serviceImages: Record<string, string> = {
  "Bookkeeping": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
  "Financial Reporting": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  "Company Secretarial & RGD Compliance": "https://images.unsplash.com/photo-1568992688065-536aad8a12f6?auto=format&fit=crop&w=800&q=80",
  "Tax & Compliance": "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
  "Payroll Management": "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
  "Advisory Services": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
};

const services = [
  {
    title: "Bookkeeping",
    icon: BookOpen,
    description: "Maintain accurate and up-to-date financial records for your business.",
    details: [
      "Proficiency in QuickBooks and Sage accounting software",
      "Daily, weekly, and monthly bookkeeping services",
      "Bank reconciliation and transaction recording",
      "Chart of accounts setup and maintenance",
      "Financial data entry and organization",
    ],
  },
  {
    title: "Financial Reporting",
    icon: FileText,
    description: "IFRS compliant financial statements and comprehensive reporting.",
    details: [
      "IFRS compliant financial statements using Draftworx",
      "Balance sheets, income statements, and cash flow statements",
      "Management reports and financial analysis",
      "Annual and interim financial reporting",
      "Customized reporting for stakeholders",
    ],
  },
  {
    title: "Company Secretarial & RGD Compliance",
    icon: Building2,
    description: "Complete RGD compliance and company registration services under Act 992.",
    details: [
      "RGD (Registrar General's Department) filings and compliance",
      "Business registration and incorporation under Companies Act, 2019 (Act 992)",
      "Annual Returns filing and compliance - ensuring timely submission to maintain good standing",
      "Company name searches and reservations",
      "Statutory register maintenance as required by Act 992",
      "Board resolution preparation and filing",
      "Change of directors, company secretary, and registered office notifications",
      "Share capital alterations and restructuring",
      "Compliance with Act 992 requirements for all company secretarial matters",
    ],
  },
  {
    title: "Tax & Compliance",
    icon: Receipt,
    description: "Expert GRA tax filing and compliance services.",
    details: [
      "GRA (Ghana Revenue Authority) filing services",
      "VAT (Value Added Tax) returns and compliance",
      "CIT (Corporate Income Tax) preparation and filing",
      "PIT (Personal Income Tax) services",
      "Tax Clearance Certificates",
      "Tax planning and advisory",
      "Tax audit support and representation",
    ],
  },
  {
    title: "Payroll Management",
    icon: Users,
    description: "Comprehensive payroll processing and SSNIT compliance.",
    details: [
      "SSNIT Tier 1 & 2 contributions processing",
      "PAYE (Pay As You Earn) calculations",
      "Payslip generation and distribution",
      "Payroll reconciliation and reporting",
      "Employee tax deductions management",
      "Statutory deductions compliance",
    ],
  },
  {
    title: "Advisory Services",
    icon: TrendingUp,
    description: "Strategic financial advisory and cashflow management.",
    details: [
      "Cashflow management and forecasting",
      "MTN Mobile Money (MoMo) integration consulting",
      "Business financial planning and strategy",
      "Budget preparation and monitoring",
      "Financial performance analysis",
      "Investment and expansion advisory",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="pt-16">
      {/* Hero Banner */}
      <section className="relative h-80 md:h-[420px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,45,20,0.74)" }} />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}>
              Our Services
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Comprehensive financial solutions tailored for SMEs and Corporates in Ghana.
              GRA compliance, IFRS reporting, payroll, advisory, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-8 text-center">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-navy-900 mb-2">
                  Local Expertise, Global Standards
                </h3>
                <p className="text-gray-600">
                  Deep understanding of Ghana&apos;s regulatory environment combined with
                  international accounting standards.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-navy-900 mb-2">
                  Professional Standards Applied
                </h3>
                <p className="text-gray-600">
                  All services follow IFRS guidelines, GRA requirements, and internationally recognised
                  accounting best practices.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-navy-900 mb-2">
                  World-Class Software
                </h3>
                <p className="text-gray-600">
                  Powered by Draftworx, QuickBooks, Sage, and Xero for accuracy and efficiency.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-navy-900 mb-2">
                  Transparent Pricing
                </h3>
                <p className="text-gray-600">
                  Clear, upfront pricing in Ghanaian Cedis (GHS ₵) with no hidden fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.title}
                  className={`flex flex-col ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } gap-8 items-center`}
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-16 h-16 bg-navy-900 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold text-navy-900">
                        {service.title}
                      </h2>
                    </div>
                    <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                    {service.title === "Company Secretarial & RGD Compliance" && (
                      <div className="bg-blue-50 border-l-4 border-navy-900 p-4 mb-6 rounded-r-lg">
                        <p className="text-sm font-semibold text-navy-900 mb-2">
                          Companies Act, 2019 (Act 992) Compliance
                        </p>
                        <p className="text-sm text-gray-700">
                          All company secretarial services are conducted in strict compliance with 
                          Act 992, ensuring your business maintains good standing with the Registrar 
                          General&apos;s Department. Annual Returns must be filed within 18 months of 
                          incorporation and annually thereafter to avoid penalties.
                        </p>
                      </div>
                    )}
                    <ul className="space-y-3">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-navy-900 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex-1 rounded-xl overflow-hidden shadow-lg h-64 md:h-72">
                    <div
                      className="w-full h-full"
                      style={{
                        backgroundImage: `url('${serviceImages[service.title]}')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-white/90 mb-8">
            Contact us today for a personalized quote in Ghanaian Cedis (GHS ₵)
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            Get a Quote
          </Link>
        </div>
      </section>
    </main>
  );
}
