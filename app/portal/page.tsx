"use client";

import Link from "next/link";
import { Lock, ArrowRight, Mail } from "lucide-react";

export default function PortalPage() {
  return (
    <main className="pt-16 min-h-screen relative flex items-center justify-center">
      {/* Full-screen background photo */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1551836022-4c4c79ecde51?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,30,15,0.80)" }} />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Green header strip */}
          <div className="bg-green-700 px-8 py-8 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Client Portal</h1>
            <p className="text-green-100 text-sm mt-1">Secure access to your financial documents</p>
          </div>

          {/* Body */}
          <div className="px-8 py-8 text-center">
            <div className="w-14 h-14 bg-amber-50 border-2 border-amber-200 rounded-full flex items-center justify-center mx-auto mb-5">
              <span className="text-2xl">🚧</span>
            </div>
            <h2 className="text-xl font-bold text-navy-900 mb-3">Coming Soon</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              We are putting the finishing touches on your secure client portal — where you will access
              financial reports, payslips, tax filings, and more at any time.
            </p>
            <p className="text-gray-600 text-sm mb-8">
              In the meantime, reach out and we will send you what you need directly.
            </p>

            <div className="space-y-3">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-500 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/"
                className="block w-full text-center text-gray-500 hover:text-gray-700 text-sm py-2 transition-colors"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>

        <p className="text-center text-white/50 text-xs mt-6">
          &copy; {new Date().getFullYear()} Tiqbooks &middot; www.tiqbooks.com
        </p>
      </div>
    </main>
  );
}
