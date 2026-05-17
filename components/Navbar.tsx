"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-navy-900">Tiqbooks</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-navy-900 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-navy-900 transition-colors font-medium"
            >
              About
            </Link>
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-navy-900 transition-colors font-medium">
                <span>Services</span>
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50">
                <Link
                  href="/services/tax-compliance"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Tax Compliance
                </Link>
                <Link
                  href="/services/payroll-management"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Payroll Management
                </Link>
                <Link
                  href="/services/bookkeeping"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Bookkeeping
                </Link>
                <Link
                  href="/services/advisory"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Business Advisory
                </Link>
                <Link
                  href="/services/financial-reporting"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Financial Reporting
                </Link>
                <Link
                  href="/services/company-secretarial"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Company Secretarial
                </Link>
              </div>
            </div>
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-navy-900 transition-colors font-medium">
                <span>Locations</span>
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50 max-h-96 overflow-y-auto">
                <Link
                  href="/locations"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors font-semibold border-b border-gray-100"
                >
                  All Regions
                </Link>
                <Link
                  href="/locations/greater-accra"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Greater Accra
                </Link>
                <Link
                  href="/locations/ashanti"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Ashanti
                </Link>
                <Link
                  href="/locations/central"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Central
                </Link>
                <Link
                  href="/locations/eastern"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Eastern
                </Link>
                <Link
                  href="/locations/western"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Western
                </Link>
                <Link
                  href="/locations/volta"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Volta
                </Link>
                <Link
                  href="/locations/northern"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Northern
                </Link>
                <Link
                  href="/locations/upper-east"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Upper East
                </Link>
                <Link
                  href="/locations/upper-west"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Upper West
                </Link>
                <Link
                  href="/locations/bono"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Bono
                </Link>
                <Link
                  href="/locations/bono-east"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Bono East
                </Link>
                <Link
                  href="/locations/oti"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Oti
                </Link>
                <Link
                  href="/locations/savanna"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Savanna
                </Link>
                <Link
                  href="/locations/north-east"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  North East
                </Link>
                <Link
                  href="/locations/ahafo"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Ahafo
                </Link>
                <Link
                  href="/locations/western-north"
                  className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-navy-900 transition-colors"
                >
                  Western North
                </Link>
              </div>
            </div>
            <Link
              href="/resources"
              className="text-gray-700 hover:text-navy-900 transition-colors font-medium"
            >
              Resources
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-navy-900 transition-colors font-medium"
            >
              Contact
            </Link>
            <Link
              href="/portal"
              className="bg-white text-navy-900 px-4 py-2 rounded-md border-2 border-navy-900 hover:bg-navy-900 hover:text-white transition-all font-semibold min-h-[44px] min-w-[120px] flex items-center justify-center"
            >
              Client Portal
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-4 pt-4">
              <Link
                href="/"
                className="text-gray-700 hover:text-navy-900 transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-navy-900 transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-navy-900 transition-colors font-medium w-full"
              >
                <span>Services</span>
                <ChevronDown size={16} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="pl-4 mt-2 space-y-2 border-l-2 border-gray-200">
                  <Link
                    href="/services/tax-compliance"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Tax Compliance
                  </Link>
                  <Link
                    href="/services/payroll-management"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Payroll Management
                  </Link>
                  <Link
                    href="/services/bookkeeping"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Bookkeeping
                  </Link>
                  <Link
                    href="/services/advisory"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Business Advisory
                  </Link>
                  <Link
                    href="/services/financial-reporting"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Financial Reporting
                  </Link>
                  <Link
                    href="/services/company-secretarial"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Company Secretarial
                  </Link>
                </div>
              )}
              <button
                onClick={() => setLocationsOpen(!locationsOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-navy-900 transition-colors font-medium w-full"
              >
                <span>Locations</span>
                <ChevronDown size={16} className={`transition-transform ${locationsOpen ? 'rotate-180' : ''}`} />
              </button>
              {locationsOpen && (
                <div className="pl-4 mt-2 space-y-2 border-l-2 border-gray-200">
                  <Link
                    href="/locations"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm font-semibold"
                    onClick={() => setIsOpen(false)}
                  >
                    All Regions
                  </Link>
                  <Link
                    href="/locations/greater-accra"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Greater Accra
                  </Link>
                  <Link
                    href="/locations/ashanti"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Ashanti
                  </Link>
                  <Link
                    href="/locations/central"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Central
                  </Link>
                  <Link
                    href="/locations/eastern"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Eastern
                  </Link>
                  <Link
                    href="/locations/western"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Western
                  </Link>
                  <Link
                    href="/locations/volta"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Volta
                  </Link>
                  <Link
                    href="/locations/northern"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Northern
                  </Link>
                  <Link
                    href="/locations/upper-east"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Upper East
                  </Link>
                  <Link
                    href="/locations/upper-west"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Upper West
                  </Link>
                  <Link
                    href="/locations/bono"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Bono
                  </Link>
                  <Link
                    href="/locations/bono-east"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Bono East
                  </Link>
                  <Link
                    href="/locations/oti"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Oti
                  </Link>
                  <Link
                    href="/locations/savanna"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Savanna
                  </Link>
                  <Link
                    href="/locations/north-east"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    North East
                  </Link>
                  <Link
                    href="/locations/ahafo"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Ahafo
                  </Link>
                  <Link
                    href="/locations/western-north"
                    className="block text-gray-600 hover:text-navy-900 transition-colors text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Western North
                  </Link>
                </div>
              )}
              <Link
                href="/resources"
                className="text-gray-700 hover:text-navy-900 transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                Resources
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-navy-900 transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/portal"
                className="bg-white text-navy-900 px-4 py-2 rounded-md border-2 border-navy-900 hover:bg-navy-900 hover:text-white transition-all text-center font-semibold min-h-[44px] flex items-center justify-center"
                onClick={() => setIsOpen(false)}
              >
                Client Portal
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
