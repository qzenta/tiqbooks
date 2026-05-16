"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

const quickFaqs = [
  {
    question: "What services does Tiqbooks offer?",
    answer: "We provide comprehensive accounting services including bookkeeping (QuickBooks & Sage), financial reporting (Draftworx), RGD compliance, GRA tax filings, payroll management, and financial advisory services for businesses in Ghana.",
  },
  {
    question: "How do I get started with Tiqbooks?",
    answer: "Simply contact us through our contact form or call us directly. We'll schedule a consultation to understand your business needs and provide a personalized quote in Ghanaian Cedis (GHS ₵).",
  },
  {
    question: "Do you handle GRA and RGD compliance?",
    answer: "Yes, we specialize in GRA tax filings (VAT, CIT, PIT) and RGD compliance including Annual Returns under Act 992. We ensure all submissions are timely and compliant to avoid penalties.",
  },
];

export default function QuickFAQ() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Quick answers to common questions about our services
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full bg-white rounded-lg shadow-md p-6">
          {quickFaqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200 last:border-0">
              <AccordionTrigger className="text-left text-lg font-semibold text-navy-900 hover:text-navy-700 py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-8">
          <Link
            href="/faq"
            className="text-navy-900 hover:text-navy-700 font-semibold underline min-h-[44px] inline-flex items-center justify-center"
          >
            View All FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}
