"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";

const regions = [
  { name: "Greater Accra Region", slug: "greater-accra", description: "Our headquarters serving Greater Accra and surrounding areas", details: "We provide comprehensive accounting, tax compliance, payroll management, and business advisory services to businesses across Greater Accra. Our team is based in the heart of the business district." },
  { name: "Ashanti Region", slug: "ashanti", description: "Professional accounting services in Kumasi and the Ashanti Region", details: "Expert accounting solutions tailored for businesses in Kumasi and the broader Ashanti Region. We specialize in tax planning, bookkeeping, and financial reporting." },
  { name: "Central Region", slug: "central", description: "Expert tax and accounting services across the Central Region", details: "Trusted tax and accounting services serving businesses throughout the Central Region. We help with compliance, tax planning, and financial management." },
  { name: "Eastern Region", slug: "eastern", description: "Trusted financial services for Eastern Region businesses", details: "Comprehensive financial services for Eastern Region enterprises. From bookkeeping to advisory, we support your business growth." },
  { name: "Western Region", slug: "western", description: "Comprehensive accounting solutions for Western Region", details: "Full-service accounting solutions designed for Western Region businesses. We provide tax, compliance, payroll, and advisory services." },
  { name: "Volta Region", slug: "volta", description: "Quality bookkeeping and tax compliance services in Volta", details: "Specialized bookkeeping and tax compliance services for Volta Region. We ensure your business meets all regulatory requirements." },
  { name: "Northern Region", slug: "northern", description: "Professional accounting services serving Northern Region", details: "Professional accounting expertise serving businesses in the Northern Region. We provide comprehensive financial management solutions." },
  { name: "Upper East Region", slug: "upper-east", description: "Dedicated accounting support for Upper East businesses", details: "Dedicated accounting support tailored for Upper East Region enterprises. We specialize in compliance and financial planning." },
  { name: "Upper West Region", slug: "upper-west", description: "Expert tax services for Upper West Region companies", details: "Expert tax services and financial advisory for Upper West Region businesses. We ensure optimal tax efficiency and compliance." },
  { name: "Bono Region", slug: "bono", description: "Accounting excellence in the Bono Region", details: "Accounting excellence and financial services for Bono Region businesses. We deliver results that drive growth." },
  { name: "Bono East Region", slug: "bono-east", description: "Professional bookkeeping for Bono East enterprises", details: "Professional bookkeeping and accounting services for Bono East Region. We maintain accurate records and ensure compliance." },
  { name: "Oti Region", slug: "oti", description: "Quality financial services in the Oti Region", details: "Quality financial services and business advisory for Oti Region. We support your business with expert guidance." },
  { name: "Savanna Region", slug: "savanna", description: "Expert tax compliance for Savanna Region businesses", details: "Expert tax compliance and accounting services for Savanna Region businesses. We ensure your business stays compliant." },
  { name: "North East Region", slug: "north-east", description: "Professional accounting in the North East Region", details: "Professional accounting services for North East Region enterprises. We provide comprehensive financial management support." },
  { name: "Ahafo Region", slug: "ahafo", description: "Trusted financial services for Ahafo Region", details: "Trusted financial services and accounting solutions for Ahafo Region. We help businesses thrive with expert guidance." },
  { name: "Western North Region", slug: "western-north", description: "Comprehensive accounting solutions in Western North", details: "Comprehensive accounting and advisory services for Western North Region. We deliver tailored solutions for your business." },
];

export default function RegionPage() {
  const params = useParams();
  const slug = params.slug as string;

  const region = regions.find((r) => r.slug === slug);

  if (!region) {
    return (
      <main className="pt-16">
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl font-bold text-navy-900 mb-4">Region Not Found</h1>
            <p className="text-gray-600 mb-8">The region you're looking for doesn't exist.</p>
            <Link href="/locations" className="text-green-600 font-semibold hover:underline">
              Back to All Locations
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[300px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-90"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 to-navy-900/50" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link
              href="/locations"
              className="flex items-center space-x-2 text-white mb-4 hover:underline"
            >
              <ArrowLeft size={20} />
              <span>Back to All Locations</span>
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-white">{region.name}</h1>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-navy-900 mb-4">About Our {region.name} Office</h2>
            <p className="text-gray-600 text-lg mb-6">{region.details}</p>
          </div>

          {/* Services Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-navy-900 mb-6">Services We Offer</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-navy-900 mb-2">Tax Compliance & Planning</h3>
                <p className="text-gray-600">Comprehensive tax compliance services and strategic tax planning to minimize your tax liability.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-navy-900 mb-2">Bookkeeping & Accounting</h3>
                <p className="text-gray-600">Accurate bookkeeping and accounting services to maintain your financial records.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-navy-900 mb-2">Payroll Management</h3>
                <p className="text-gray-600">End-to-end payroll services including PAYE and SSNIT calculations.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-navy-900 mb-2">Business Advisory</h3>
                <p className="text-gray-600">Expert guidance to help your business grow and succeed.</p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-green-50 p-8 rounded-lg mb-12">
            <h2 className="text-2xl font-bold text-navy-900 mb-6">Get in Touch</h2>
            <p className="text-gray-600 mb-6">
              Ready to partner with us? Contact our {region.name} team to discuss how we can support your business.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
            >
              Contact Us
            </Link>
          </div>

          {/* Other Regions */}
          <div>
            <h2 className="text-2xl font-bold text-navy-900 mb-6">Explore Other Regions</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {regions
                .filter((r) => r.slug !== slug)
                .slice(0, 6)
                .map((r) => (
                  <Link key={r.slug} href={`/locations/${r.slug}`}>
                    <div className="p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-600 transition-all cursor-pointer">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-5 h-5 text-green-600" />
                        <h3 className="font-semibold text-navy-900 hover:text-green-600">{r.name}</h3>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
            <div className="mt-6">
              <Link
                href="/locations"
                className="text-green-600 font-semibold hover:underline flex items-center space-x-2"
              >
                <span>View All Regions</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
