import { Metadata } from "next";
import Link from "next/link";
import { Award, TrendingUp, Clock, DollarSign, ArrowRight, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | Tiqbooks - Real Results for Ghanaian Businesses",
  description: "See how Tiqbooks helped Ghanaian businesses optimize finances, ensure compliance, and achieve growth.",
};

const caseStudies = [
  {
    id: 1,
    title: "Kumasi Imports Ltd",
    industry: "Import/Export Trading",
    services: ["Bookkeeping", "Financial Reporting", "VAT Compliance"],
    challenge:
      "Kumasi Imports was managing invoices and transactions manually using spreadsheets. They struggled with VAT filing deadlines, had no clear picture of monthly profitability, and faced GRA compliance issues.",
    solution:
      "We implemented QuickBooks with bank feed integration for automatic transaction capture. Set up monthly VAT tracking, created profit & loss dashboards, and established compliance protocols with GRA deadlines.",
    results: [
      "VAT compliance: 100% on-time filings (previously 60%)",
      "Monthly financial reports now delivered within 5 days of month-end",
      "Identified ₵45,000 in annual cost savings",
      "Reduced month-end closing time from 3 weeks to 3 days",
    ],
    metrics: {
      timeReduction: "82%",
      costSavings: "₵45,000",
      compliance: "100%",
    },
    testimonial:
      "Tiqbooks transformed how we manage our finances. We now have real-time visibility into our business performance and never miss VAT deadlines.",
    client: "Kwesi Mensah, Managing Director",
    bg: "linear-gradient(135deg, #3d2800 0%, #6b4400 60%, #0f766e 100%)",
    initial: "KI",
  },
  {
    id: 2,
    title: "TechHub Ghana Ltd",
    industry: "Software Development",
    services: ["Payroll Management", "Tax Compliance", "CIT/PIT Filing"],
    challenge:
      "With 15 employees spread across Accra, they were manually calculating salaries in Excel. PAYE payments were frequently late, SSNIT contributions were inconsistent, and year-end tax filings were chaotic.",
    solution:
      "Migrated to our payroll system with automatic PAYE/SSNIT calculations. Set up monthly remittance schedules, automated tax withholdings, and implemented annual reconciliation processes for CIT/PIT.",
    results: [
      "100% accurate PAYE calculations (zero GRA adjustments)",
      "SSNIT contributions improved from 60% to 100% compliance",
      "CIT filing completed 2 months earlier than previous year",
      "Employees now receive payslips 48 hours before payment",
    ],
    metrics: {
      payrollAccuracy: "100%",
      complianceImprovement: "67%",
      timeReduction: "60%",
    },
    testimonial:
      "The payroll system is a game-changer. Our HR team spends 5 hours/month instead of 20, and our employees trust the system completely.",
    client: "Ama Owusu, HR Manager",
    bg: "linear-gradient(135deg, #0a2e2a 0%, #0f766e 60%, #14b8a6 100%)",
    initial: "TG",
  },
  {
    id: 3,
    title: "Accra Manufacturing Co",
    industry: "Light Manufacturing",
    services: ["Financial Reporting", "Advisory Services", "Budget Planning"],
    challenge:
      "Leadership had no clear understanding of monthly profitability. They suspected they were losing money in certain product lines but couldn't identify where. Budget planning was non-existent.",
    solution:
      "Implemented Draftworx financial reporting with detailed profit analysis by product line. Created monthly financial dashboards and developed a 12-month cashflow forecast with budget vs actual tracking.",
    results: [
      "Identified 3 unprofitable product lines (15% of revenue, -8% margin)",
      "Reallocated resources to high-margin products (+12% overall margin)",
      "Developed 6-month cashflow forecast, preventing potential cash crisis",
      "Management now makes decisions based on real financial data, not intuition",
    ],
    metrics: {
      marginImprovement: "12%",
      profitIncrease: "₵120,000/year",
      cashflowVisibility: "6-month",
    },
    testimonial:
      "The financial insights from Tiqbooks revealed that we were burning money in areas we didn't even realize. This data-driven approach has transformed our decision-making.",
    client: "David Asante, General Manager",
    bg: "linear-gradient(135deg, #003d22 0%, #006B3F 60%, #0f766e 100%)",
    initial: "AM",
  },
  {
    id: 4,
    title: "Ashanti Law Firm",
    industry: "Professional Services",
    services: ["Company Secretarial", "RGD Compliance", "Annual Returns"],
    challenge:
      "As a growing law firm restructuring from partnership to company, they needed to navigate RGD requirements and Act 992 compliance. They missed an Annual Returns deadline, incurring penalties.",
    solution:
      "Handled company registration restructuring, prepared all RGD forms, and established a compliance calendar system. Implemented quarterly check-ins to ensure ongoing Act 992 compliance.",
    results: [
      "Successfully completed company restructuring and new registration",
      "100% on-time Annual Returns filing (recovered from previous penalties)",
      "Zero compliance issues or surprises from RGD",
      "Board resolution tracking system prevents future deadline misses",
    ],
    metrics: {
      filingAccuracy: "100%",
      deadline: "0 missed",
      penaltyRecovery: "₵8,500",
    },
    testimonial:
      "Navigating RGD requirements was daunting, but Tiqbooks handled it seamlessly. We're now confident our company is fully compliant with all statutory requirements.",
    client: "Abena Boateng, Managing Partner",
    bg: "linear-gradient(135deg, #0a0f2e 0%, #1a3a6b 60%, #0f3460 100%)",
    initial: "AL",
  },
  {
    id: 5,
    title: "Helix Consultants Ltd",
    industry: "Management Consulting",
    services: ["Advisory Services", "Cashflow Forecasting", "MoMo Integration"],
    challenge:
      "Rapidly growing consultancy struggled with inconsistent cashflow. Invoices were paid late, they had no payment system integration, and couldn't forecast cash positions beyond 2-3 weeks.",
    solution:
      "Implemented MTN MoMo payment collection system with automatic reconciliation. Created rolling 12-month cashflow forecast and optimized payment terms for better cashflow timing.",
    results: [
      "Average Days Sales Outstanding (DSO) reduced from 45 to 28 days",
      "Implemented MoMo payments: 70% of invoices now paid within 7 days",
      "12-month cashflow forecast identified ₵200,000 working capital improvement opportunity",
      "Zero cashflow emergencies after forecast implementation",
    ],
    metrics: {
      dsooImprovement: "38%",
      paymentSpeed: "70%",
      workingCapital: "₵200,000",
    },
    testimonial:
      "The combination of better collections systems and cashflow forecasting has completely transformed our financial position. We now manage growth confidently.",
    client: "Richard Takyi, Finance Director",
    bg: "linear-gradient(135deg, #003d22 0%, #0f766e 60%, #14b8a6 100%)",
    initial: "HC",
  },
  {
    id: 6,
    title: "GoldLeaf Export Company",
    industry: "Agricultural Export",
    services: ["Bookkeeping", "Tax Planning", "Export Compliance"],
    challenge:
      "Export-focused business struggled with international transaction tracking, VAT recovery claims, and optimizing tax position for export income. Annual tax bill was unpredictable and high.",
    solution:
      "Set up specialized accounting for export transactions, implemented VAT recovery tracking for export-related inputs, and developed annual tax planning strategy leveraging available deductions and exemptions.",
    results: [
      "VAT recovery improved from 45% to 87% of eligible inputs (₵62,000 annual improvement)",
      "Tax bill reduced by 16% through strategic planning",
      "Export transaction accuracy improved to 99.8%",
      "Predictable quarterly tax costs vs previous year-end surprises",
    ],
    metrics: {
      vatRecovery: "87%",
      taxReduction: "16%",
      versionAnnualBenefit: "₵62,000",
    },
    testimonial:
      "We were leaving money on the table with VAT recovery and not optimizing our tax position. Tiqbooks' expertise in export accounting has directly improved our bottom line.",
    client: "Yaw Mensah, Finance Manager",
    bg: "linear-gradient(135deg, #3d2800 0%, #FCD116 60%, #006B3F 100%)",
    initial: "GL",
  },
];

export default function PortfolioPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #003d22 0%, #006B3F 50%, #0f4c35 100%)",
          }}
        >
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Client Success Stories
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              See the real impact Tiqbooks has made for Ghanaian businesses across
              different industries and growth stages.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: "Clients Served", value: "120+" },
              { label: "Average Tax Savings", value: "₵24,000" },
              { label: "Avg Time Saved/Month", value: "35 hrs" },
              { label: "Compliance Success", value: "99.8%" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl font-bold text-green-400 mb-2">{stat.value}</div>
                <div className="text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-2 text-center">Featured Case Studies</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Real businesses. Real solutions. Real results.
          </p>

          <div className="space-y-12">
            {caseStudies.map((caseStudy, idx) => (
              <div
                key={caseStudy.id}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  idx % 2 === 1 ? "md:grid-cols-2" : ""
                }`}
              >
                {/* Text on left for even, right for odd */}
                <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                  <div className="mb-4 flex items-center space-x-2">
                    <Award className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-green-600 uppercase">Case Study</span>
                  </div>
                  <h3 className="text-3xl font-bold text-navy-900 mb-2">{caseStudy.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {caseStudy.industry} • {caseStudy.services.join(" • ")}
                  </p>

                  <div className="space-y-6 mb-6">
                    <div>
                      <h4 className="font-bold text-navy-900 mb-2 flex items-center">
                        <span className="w-2 h-2 bg-red-600 rounded-full mr-3" />
                        Challenge
                      </h4>
                      <p className="text-gray-600">{caseStudy.challenge}</p>
                    </div>

                    <div>
                      <h4 className="font-bold text-navy-900 mb-2 flex items-center">
                        <span className="w-2 h-2 bg-green-600 rounded-full mr-3" />
                        Solution
                      </h4>
                      <p className="text-gray-600">{caseStudy.solution}</p>
                    </div>

                    <div>
                      <h4 className="font-bold text-navy-900 mb-3 flex items-center">
                        <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                        Results
                      </h4>
                      <ul className="space-y-2">
                        {caseStudy.results.map((result, i) => (
                          <li key={i} className="flex items-start space-x-2 text-gray-700">
                            <span className="text-green-600 font-bold">✓</span>
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {Object.entries(caseStudy.metrics).map(([key, value]) => (
                      <div key={key} className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{value}</div>
                        <div className="text-xs text-gray-600 mt-1 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Testimonial */}
                  <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-green-600">
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-3 italic">"{caseStudy.testimonial}"</p>
                    <p className="text-sm font-semibold text-navy-900">{caseStudy.client}</p>
                  </div>
                </div>

                {/* Visual on right for even, left for odd */}
                <div className={idx % 2 === 1 ? "md:order-1" : ""}>
                  <div
                    className="rounded-lg overflow-hidden h-96 flex items-center justify-center"
                    style={{ background: caseStudy.bg }}
                  >
                    <div className="text-center text-white">
                      <div className="text-8xl font-black mb-4 opacity-30">{caseStudy.initial}</div>
                      <div className="text-xl font-semibold opacity-80">{caseStudy.title}</div>
                      <div className="text-sm opacity-60 mt-1">{caseStudy.industry}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits Summary */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">What Our Clients Achieve</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: <Clock className="w-10 h-10 text-green-600" />,
                title: "Time Savings",
                desc: "Average 35 hours/month saved on bookkeeping and compliance",
              },
              {
                icon: <DollarSign className="w-10 h-10 text-green-600" />,
                title: "Cost Reduction",
                desc: "Average ₵24,000 annual tax savings through strategic planning",
              },
              {
                icon: <TrendingUp className="w-10 h-10 text-green-600" />,
                title: "Growth Focus",
                desc: "Leadership spends time on strategy, not spreadsheets",
              },
              {
                icon: <Award className="w-10 h-10 text-green-600" />,
                title: "Compliance Peace",
                desc: "99.8% filing accuracy. Zero GRA penalties.",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg text-center">
                <div className="flex justify-center mb-4">{benefit.icon}</div>
                <h3 className="font-bold text-navy-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Your Success Story Starts Here</h2>
          <p className="text-xl text-white/90 mb-8">
            Let's work together to optimize your finances and unlock your business's potential.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-navy-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/90 transition-all"
            >
              Schedule a Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center bg-white/10 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/20 transition-all border border-white/30"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
