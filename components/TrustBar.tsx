"use client";

import { Shield, CheckCircle } from "lucide-react";

export default function TrustBar() {
  return (
    <section className="bg-navy-900 text-white py-6 border-b-2 border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
          <div className="flex items-center space-x-3">
            <Shield className="w-6 h-6 text-white flex-shrink-0" />
            <span className="text-base md:text-lg font-semibold">
              Registered with ICAG
            </span>
          </div>
          <div className="hidden md:block w-px h-8 bg-white/30" />
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-6 h-6 text-white flex-shrink-0" />
            <span className="text-base md:text-lg font-semibold">
              Compliant with GRA & RGD Standards
            </span>
          </div>
          {/* Optional: Logo placeholders */}
          <div className="hidden lg:flex items-center space-x-6 ml-auto">
            <div className="flex items-center space-x-2 opacity-80">
              <div className="w-16 h-8 bg-white/10 rounded flex items-center justify-center">
                <span className="text-xs text-white/70">ICAG</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 opacity-80">
              <div className="w-20 h-8 bg-white/10 rounded flex items-center justify-center">
                <span className="text-xs text-white/70">Draftworx</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
