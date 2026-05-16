"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FileText, TrendingUp, Calendar } from "lucide-react";

const resources = [
  {
    title: "Tax Tips",
    description: "Essential tax planning strategies and GRA compliance tips for Ghanaian businesses.",
    icon: FileText,
    link: "/resources",
  },
  {
    title: "RGD Updates",
    description: "Latest Act 992 compliance requirements and Annual Returns filing guidance.",
    icon: Calendar,
    link: "/resources",
  },
  {
    title: "Business Growth",
    description: "Financial insights and strategies to help your business thrive in Ghana.",
    icon: TrendingUp,
    link: "/resources",
  },
];

export default function ResourcesPreview() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
            Resources & Insights
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay informed with expert guidance on tax, compliance, and business growth
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((resource, index) => {
            const IconComponent = resource.icon;
            return (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={resource.link}>
                  <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-navy-200 h-full flex flex-col">
                    <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-900 mb-3">
                      {resource.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed flex-grow">
                      {resource.description}
                    </p>
                    <div className="mt-4 text-navy-900 font-semibold text-sm hover:underline">
                      Learn More →
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/resources"
            className="inline-block bg-navy-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-navy-800 transition-colors shadow-lg hover:shadow-xl min-h-[44px] min-w-[120px] flex items-center justify-center"
          >
            View All Resources
          </Link>
        </div>
      </div>
    </section>
  );
}
