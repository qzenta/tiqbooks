"use client";

import { motion } from "framer-motion";
import { SiQuickbooks, SiSage, SiXero } from "react-icons/si";
import { FileText } from "lucide-react";

export default function TechStack() {
  const software = [
    {
      name: "QuickBooks",
      icon: SiQuickbooks,
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-100",
      desc: "Cloud bookkeeping & real-time reporting",
    },
    {
      name: "Sage",
      icon: SiSage,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-100",
      desc: "Advanced payroll & multi-currency accounting",
    },
    {
      name: "Xero",
      icon: SiXero,
      color: "text-blue-500",
      bg: "bg-blue-50",
      border: "border-blue-100",
      desc: "Online invoicing & bank feeds automation",
    },
    {
      name: "Draftworx",
      icon: FileText,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      border: "border-indigo-100",
      desc: "IFRS-compliant financial statement drafting",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Powered by World-Class Software
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We leverage industry-leading tools to deliver accurate, efficient, and audit-ready financial solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {software.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col items-center justify-center p-6 ${item.bg} rounded-xl border-2 ${item.border} hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
              >
                <IconComponent className={`w-14 h-14 ${item.color} mb-4`} />
                <span className="text-lg font-bold text-navy-900 mb-1">{item.name}</span>
                <p className="text-xs text-gray-500 text-center leading-snug">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
