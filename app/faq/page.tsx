import { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Tiqbooks - Ghana Accounting Services",
  description: "Common questions about Tiqbooks accounting services, GRA compliance, RGD filings, SSNIT, and tax services in Ghana.",
};

const faqs = [
  {
    question: "What accounting software do you use for bookkeeping?",
    answer: "We use QuickBooks and Sage, two industry-leading accounting software platforms. These tools enable us to maintain accurate, real-time financial records for your business and ensure seamless integration with your banking and financial systems.",
  },
  {
    question: "Do you handle GRA (Ghana Revenue Authority) tax filings?",
    answer: "Yes, we provide comprehensive GRA tax filing services including VAT (Value Added Tax), CIT (Corporate Income Tax), and PIT (Personal Income Tax) returns. We ensure all filings are submitted on time and comply with GRA regulations to avoid penalties.",
  },
  {
    question: "What is RGD compliance and why is it important?",
    answer: "RGD (Registrar General's Department) compliance involves filing Annual Returns and maintaining company records as required by the Companies Act, 2019 (Act 992). Non-compliance can result in penalties and affect your company's good standing. We handle all RGD filings, including Annual Returns, change of directors, and statutory register maintenance.",
  },
  {
    question: "How do you handle SSNIT contributions?",
    answer: "We manage both SSNIT Tier 1 and Tier 2 contributions for your employees. This includes calculating contributions, processing payments, generating payslips, and ensuring compliance with SSNIT regulations. We also handle PAYE (Pay As You Earn) tax deductions.",
  },
  {
    question: "What is Draftworx and why do you use it?",
    answer: "Draftworx is professional financial reporting software that enables us to generate IFRS-compliant financial statements efficiently. It ensures accuracy, consistency, and compliance with international accounting standards, which is essential for businesses operating in Ghana's regulated financial environment.",
  },
  {
    question: "How much do your services cost?",
    answer: "Our pricing is transparent and tailored to your business needs. We provide quotes in Ghanaian Cedis (GHS ₵) with no hidden fees. Pricing depends on the scope of services required, company size, and complexity. Contact us for a personalized quote.",
  },
  {
    question: "Do you work with small businesses and startups?",
    answer: "Absolutely! We specialize in serving SMEs and startups in Ghana. Our services are designed to scale with your business, from initial setup and bookkeeping to comprehensive financial reporting and compliance as you grow.",
  },
  {
    question: "How quickly can you process my Annual Returns?",
    answer: "We typically process Annual Returns within 5-7 business days, depending on the completeness of your records. We recommend filing at least one month before the deadline to avoid late penalties. We'll keep you updated throughout the process.",
  },
  {
    question: "Can you help with tax audits?",
    answer: "Yes, we provide tax audit support and representation services. Our team will help prepare documentation, respond to GRA inquiries, and represent your business during audits. We ensure all records are properly maintained and readily available.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept payments via MTN Mobile Money (MoMo), bank transfers, and other convenient payment methods. All payments are processed in Ghanaian Cedis (GHS ₵). Contact us for payment details and to receive our MoMo QR code.",
  },
];

export default function FAQPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our accounting, tax, and compliance services in Ghana.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
                <AccordionTrigger className="text-left text-lg font-semibold text-navy-900 hover:text-navy-700 py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Contact CTA */}
          <div className="mt-12 text-center p-8 bg-gray-50 rounded-lg">
            <h2 className="text-2xl font-bold text-navy-900 mb-4">
              Still have questions?
            </h2>
            <p className="text-gray-600 mb-6">
              Contact us for personalized assistance with your accounting and compliance needs.
            </p>
            <a
              href="/contact"
              className="inline-block bg-navy-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-navy-800 transition-colors min-h-[44px] min-w-[140px] flex items-center justify-center"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
