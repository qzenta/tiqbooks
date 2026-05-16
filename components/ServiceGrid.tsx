"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  FileText,
  Building2,
  Receipt,
  Users,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    title: "Bookkeeping",
    description: "Proficiency in QuickBooks and Sage for accurate financial record-keeping.",
    icon: BookOpen,
    highlight: "QuickBooks & Sage",
  },
  {
    title: "Financial Reporting",
    description: "IFRS compliant statements using Draftworx for comprehensive financial insights.",
    icon: FileText,
    highlight: "Draftworx",
  },
  {
    title: "Company Secretarial",
    description: "RGD filings, Business Registration, and Annual Returns management.",
    icon: Building2,
    highlight: "RGD Compliance",
  },
  {
    title: "Tax & Compliance",
    description: "GRA filing (VAT, CIT, PIT) and Tax Clearance Certificates.",
    icon: Receipt,
    highlight: "GRA Compliance",
  },
  {
    title: "Payroll Management",
    description: "SSNIT Tier 1 & 2 contributions, PAYE calculations, and Payslips.",
    icon: Users,
  },
  {
    title: "Advisory Services",
    description: "Cashflow management and MTN Mobile Money (MoMo) integration consulting.",
    icon: TrendingUp,
  },
];

export default function ServiceGrid() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive financial solutions tailored for Ghanaian businesses
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-navy-200"
              >
                <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center mb-4">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">
                  {service.title}
                </h3>
                {service.highlight && (
                  <p className="text-sm font-semibold text-navy-600 mb-3">
                    {service.highlight}
                  </p>
                )}
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
