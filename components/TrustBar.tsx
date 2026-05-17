"use client";

import { Shield, CheckCircle, Award } from "lucide-react";

export default function TrustBar() {
  return (
    <section className="bg-green-700 text-white py-5 border-b-2 border-green-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-center sm:text-left">
          <div className="flex items-center space-x-3">
            <Shield className="w-5 h-5 text-green-200 flex-shrink-0" />
            <span className="text-sm md:text-base font-semibold">
              GRA &amp; RGD Compliance Specialists
            </span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/30" />
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-200 flex-shrink-0" />
            <span className="text-sm md:text-base font-semibold">
              IFRS-Compliant Financial Reporting
            </span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-white/30" />
          <div className="flex items-center space-x-3">
            <Award className="w-5 h-5 text-green-200 flex-shrink-0" />
            <span className="text-sm md:text-base font-semibold">
              Serving All 16 Regions of Ghana
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
