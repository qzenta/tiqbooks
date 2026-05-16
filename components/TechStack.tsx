"use client";

import { motion } from "framer-motion";
import { SiQuickbooks, SiSage } from "react-icons/si";
import { FileText } from "lucide-react";

export default function TechStack() {
  const software = [
    { name: "QuickBooks", icon: SiQuickbooks, color: "text-green-600" },
    { name: "Sage", icon: SiSage, color: "text-purple-600" },
    { name: "Draftworx", icon: FileText, color: "text-blue-600" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
            Powered by World-Class Software
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We leverage industry-leading tools to deliver accurate and efficient financial solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {software.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-white to-gray-50 rounded-xl border-2 border-gray-100 hover:border-navy-200 hover:shadow-lg transition-all"
              >
                <IconComponent className={`w-20 h-20 ${item.color} mb-6`} />
                <span className="text-xl font-semibold text-navy-900">{item.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
