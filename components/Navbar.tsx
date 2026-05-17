"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);
    setServicesOpen(false);
    setLocationsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" onClick={close}>
            <span className="text-2xl font-bold text-navy-900">Tiqbooks</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors font-medium text-sm lg:text-base">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors font-medium text-sm lg:text-base">
              About
            </Link>

            {/* Services dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors font-medium text-sm lg:text-base">
                <span>Services</span>
                <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute left-0 top-full mt-1 w-56 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50 border border-gray-100">
                {[
                  { label: "Tax Compliance", href: "/services/tax-compliance" },
                  { label: "Payroll Management", href: "/services/payroll-management" },
                  { label: "Bookkeeping", href: "/services/bookkeeping" },
                  { label: "Business Advisory", href: "/services/advisory" },
                  { label: "Financial Reporting", href: "/services/financial-reporting" },
                  { label: "Company Secretarial", href: "/services/company-secretarial" },
                ].map((item) => (
                  <Link key={item.href} href={item.href}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Locations dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors font-medium text-sm lg:text-base">
                <span>Locations</span>
                <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute left-0 top-full mt-1 w-52 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50 max-h-80 overflow-y-auto border border-gray-100">
                <Link href="/locations" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors font-semibold border-b border-gray-100">
                  All Regions
                </Link>
                {[
                  ["Greater Accra", "greater-accra"], ["Ashanti", "ashanti"], ["Central", "central"],
                  ["Eastern", "eastern"], ["Western", "western"], ["Volta", "volta"],
                  ["Northern", "northern"], ["Upper East", "upper-east"], ["Upper West", "upper-west"],
                  ["Bono", "bono"], ["Bono East", "bono-east"], ["Oti", "oti"],
                  ["Savanna", "savanna"], ["North East", "north-east"], ["Ahafo", "ahafo"],
                  ["Western North", "western-north"],
                ].map(([label, slug]) => (
                  <Link key={slug} href={`/locations/${slug}`}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors">
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/resources" className="text-gray-700 hover:text-green-600 transition-colors font-medium text-sm lg:text-base">
              Resources
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors font-medium text-sm lg:text-base">
              Contact
            </Link>
            <Link href="/portal"
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-500 transition-all font-semibold text-sm min-h-[40px] flex items-center justify-center">
              Client Portal
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu — absolute overlay panel */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-50 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <Link href="/" onClick={close}
              className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-700 font-medium transition-colors">
              Home
            </Link>
            <Link href="/about" onClick={close}
              className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-700 font-medium transition-colors">
              About
            </Link>

            {/* Services accordion */}
            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-gray-700 hover:bg-green-50 font-medium transition-colors"
              >
                <span>Services</span>
                <ChevronDown size={16} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l-2 border-green-200 pl-3">
                  {[
                    ["Tax Compliance", "/services/tax-compliance"],
                    ["Payroll Management", "/services/payroll-management"],
                    ["Bookkeeping", "/services/bookkeeping"],
                    ["Business Advisory", "/services/advisory"],
                    ["Financial Reporting", "/services/financial-reporting"],
                    ["Company Secretarial", "/services/company-secretarial"],
                  ].map(([label, href]) => (
                    <Link key={href} href={href} onClick={close}
                      className="block py-2 text-sm text-gray-600 hover:text-green-700 transition-colors">
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Locations accordion */}
            <div>
              <button
                onClick={() => setLocationsOpen(!locationsOpen)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-gray-700 hover:bg-green-50 font-medium transition-colors"
              >
                <span>Locations</span>
                <ChevronDown size={16} className={`transition-transform ${locationsOpen ? "rotate-180" : ""}`} />
              </button>
              {locationsOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l-2 border-green-200 pl-3">
                  <Link href="/locations" onClick={close}
                    className="block py-2 text-sm font-semibold text-gray-700 hover:text-green-700 transition-colors">
                    All Regions
                  </Link>
                  {[
                    ["Greater Accra", "greater-accra"], ["Ashanti", "ashanti"], ["Central", "central"],
                    ["Eastern", "eastern"], ["Western", "western"], ["Volta", "volta"],
                    ["Northern", "northern"], ["Upper East", "upper-east"], ["Upper West", "upper-west"],
                    ["Bono", "bono"], ["Bono East", "bono-east"], ["Oti", "oti"],
                    ["Savanna", "savanna"], ["North East", "north-east"], ["Ahafo", "ahafo"],
                    ["Western North", "western-north"],
                  ].map(([label, slug]) => (
                    <Link key={slug} href={`/locations/${slug}`} onClick={close}
                      className="block py-2 text-sm text-gray-600 hover:text-green-700 transition-colors">
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/resources" onClick={close}
              className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-700 font-medium transition-colors">
              Resources
            </Link>
            <Link href="/contact" onClick={close}
              className="block px-3 py-3 rounded-lg text-gray-700 hover:bg-green-50 hover:text-green-700 font-medium transition-colors">
              Contact
            </Link>

            <div className="pt-2 pb-1">
              <Link href="/portal" onClick={close}
                className="block w-full text-center bg-green-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-green-500 transition-colors">
                Client Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
