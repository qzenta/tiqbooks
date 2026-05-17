"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const regions = [
  { name: "Greater Accra Region", slug: "greater-accra", description: "Our headquarters serving Greater Accra and surrounding areas" },
  { name: "Ashanti Region", slug: "ashanti", description: "Professional accounting services in Kumasi and the Ashanti Region" },
  { name: "Central Region", slug: "central", description: "Expert tax and accounting services across the Central Region" },
  { name: "Eastern Region", slug: "eastern", description: "Trusted financial services for Eastern Region businesses" },
  { name: "Western Region", slug: "western", description: "Comprehensive accounting solutions for Western Region" },
  { name: "Volta Region", slug: "volta", description: "Quality bookkeeping and tax compliance services in Volta" },
  { name: "Northern Region", slug: "northern", description: "Professional accounting services serving Northern Region" },
  { name: "Upper East Region", slug: "upper-east", description: "Dedicated accounting support for Upper East businesses" },
  { name: "Upper West Region", slug: "upper-west", description: "Expert tax services for Upper West Region companies" },
  { name: "Bono Region", slug: "bono", description: "Accounting excellence in the Bono Region" },
  { name: "Bono East Region", slug: "bono-east", description: "Professional bookkeeping for Bono East enterprises" },
  { name: "Oti Region", slug: "oti", description: "Quality financial services in the Oti Region" },
  { name: "Savanna Region", slug: "savanna", description: "Expert tax compliance for Savanna Region businesses" },
  { name: "North East Region", slug: "north-east", description: "Professional accounting in the North East Region" },
  { name: "Ahafo Region", slug: "ahafo", description: "Trusted financial services for Ahafo Region" },
  { name: "Western North Region", slug: "western-north", description: "Comprehensive accounting solutions in Western North" },
];

export default function LocationsPage() {
  return (
    <main className="pt-16">
      {/* Hero Banner */}
      <section className="relative h-80 md:h-[420px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1577705998148-6da4f3963bc8?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,45,20,0.74)" }} />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}>
              Our Locations Across Ghana
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Professional accounting, tax, and financial services in all 16 regions of Ghana.
            </p>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-2">Service Locations</h2>
            <p className="text-gray-600">We serve businesses in every region across Ghana</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regions.map((region) => (
              <Link key={region.slug} href={`/locations/${region.slug}`}>
                <div className="group bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-200 hover:border-green-600 cursor-pointer h-full">
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <MapPin className="w-6 h-6 text-green-600" />
                      <h3 className="text-xl font-bold text-navy-900 group-hover:text-green-600 transition-colors">
                        {region.name}
                      </h3>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">{region.description}</p>
                    <div className="flex items-center text-green-600 font-semibold text-sm">
                      Learn More →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">Can't Find Your Region?</h2>
          <p className="text-lg text-gray-600 mb-8">
            We're expanding our services across Ghana. Contact us to discuss how we can serve your business.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-navy-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-navy-900/90 transition-all"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
