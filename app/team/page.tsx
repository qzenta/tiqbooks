"use client";

import Link from "next/link";
import { Mail, Linkedin, Award, CheckCircle } from "lucide-react";

interface TeamMember {
  id: number;
  name: string;
  title: string;
  credentials: string[];
  bio: string;
  expertise: string[];
  email?: string;
  social?: {
    linkedin?: string;
  };
  avatar: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Nerkke Korsah",
    title: "Founder & Lead Accountant",
    credentials: ["ICAG Member", "GRA Certified", "RGD Expert"],
    bio: "Chartered accountant with over 10 years of experience in financial reporting, tax compliance, and business advisory. Specializes in helping SMEs navigate Ghana's complex tax landscape.",
    expertise: ["Bookkeeping", "Financial Reporting", "Tax Planning", "Advisory Services"],
    email: "nerkke@tiqbooks.com",
    social: {
      linkedin: "https://linkedin.com/in/nerkke-korsah",
    },
    avatar: "NK",
  },
  {
    id: 2,
    name: "Abena Mensah",
    title: "Bookkeeping Specialist",
    credentials: ["QuickBooks Certified", "VAT Specialist", "SSNIT Expert"],
    bio: "Expert bookkeeper with 7 years of hands-on experience in QuickBooks and Sage. Passionate about helping businesses maintain accurate financial records and stay compliant with GRA requirements.",
    expertise: ["Bookkeeping", "Payroll Management", "VAT Returns", "Financial Records"],
    email: "abena@tiqbooks.com",
    avatar: "AM",
  },
  {
    id: 3,
    name: "Kofi Amponsah",
    title: "Tax & Compliance Officer",
    credentials: ["GRA Trained", "RGD Specialist", "Audit Certified"],
    bio: "Dedicated compliance expert with 8 years of experience in tax administration and company secretarial work. Ensures clients meet all statutory requirements and avoid costly penalties.",
    expertise: ["Tax Compliance", "RGD Filings", "Audit Preparation", "Company Secretarial"],
    email: "kofi@tiqbooks.com",
    avatar: "KA",
  },
  {
    id: 4,
    name: "Ama Osei",
    title: "Operations Manager",
    credentials: ["Draftworx Certified", "Client Success", "Portal Administrator"],
    bio: "Client relations specialist ensuring smooth onboarding and exceptional service delivery. Manages client portal access, document coordination, and helps clients get maximum value from our services.",
    expertise: ["Client Onboarding", "Portal Support", "Service Delivery", "Document Management"],
    email: "ama@tiqbooks.com",
    avatar: "AO",
  },
];

export default function TeamPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-75"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 to-navy-900/50" />
        </div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Team</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Expert accountants dedicated to your business success. Meet the team behind Tiqbooks.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-2">Meet Our Experts</h2>
            <p className="text-gray-600">Committed to delivering excellence in every aspect of your accounting needs.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200 group"
              >
                {/* Avatar */}
                <div className="flex justify-center pt-8 pb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-navy-900 to-navy-700 rounded-full flex items-center justify-center group-hover:shadow-lg transition-shadow">
                    <span className="text-white font-bold text-lg">{member.avatar}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 pb-6">
                  {/* Name & Title */}
                  <h3 className="text-lg font-bold text-navy-900 text-center mb-1">{member.name}</h3>
                  <p className="text-sm text-green-600 font-semibold text-center mb-4">{member.title}</p>

                  {/* Credentials */}
                  <div className="mb-4 space-y-2">
                    {member.credentials.map((cred, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-gray-600">
                        <Award className="w-3 h-3 text-green-600 flex-shrink-0" />
                        <span>{cred}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{member.bio}</p>

                  {/* Expertise */}
                  <div className="mb-4 space-y-1">
                    <p className="text-xs font-semibold text-gray-700 mb-2">Expertise</p>
                    <div className="flex flex-wrap gap-1">
                      {member.expertise.slice(0, 3).map((exp, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex items-center justify-center space-x-3">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="text-gray-600 hover:text-navy-900 transition-colors p-2 hover:bg-gray-50 rounded-lg"
                          title="Email"
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                      )}
                      {member.social?.linkedin && (
                        <a
                          href={member.social.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-blue-600 transition-colors p-2 hover:bg-gray-50 rounded-lg"
                          title="LinkedIn"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Features */}
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-8">Why Trust Our Team</h2>
              <div className="space-y-6">
                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 mb-2">ICAG Certified Members</h3>
                    <p className="text-gray-600 text-sm">All team members maintain active ICAG membership and continuous professional development.</p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 mb-2">Ghana-Focused Expertise</h3>
                    <p className="text-gray-600 text-sm">Deep understanding of GRA, RGD, SSNIT, and all Ghanaian compliance requirements.</p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 mb-2">60+ Years Combined Experience</h3>
                    <p className="text-gray-600 text-sm">Our team brings decades of hands-on experience with businesses of all sizes.</p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 mb-2">Software Specialists</h3>
                    <p className="text-gray-600 text-sm">Certified in QuickBooks, Sage, Draftworx, and other leading accounting platforms.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-xl text-center shadow-md">
                <p className="text-4xl font-bold text-green-600 mb-2">60+</p>
                <p className="text-gray-600 font-semibold">Years Combined Experience</p>
              </div>
              <div className="bg-white p-8 rounded-xl text-center shadow-md">
                <p className="text-4xl font-bold text-green-600 mb-2">500+</p>
                <p className="text-gray-600 font-semibold">SMEs Served</p>
              </div>
              <div className="bg-white p-8 rounded-xl text-center shadow-md">
                <p className="text-4xl font-bold text-green-600 mb-2">100%</p>
                <p className="text-gray-600 font-semibold">ICAG Certified</p>
              </div>
              <div className="bg-white p-8 rounded-xl text-center shadow-md">
                <p className="text-4xl font-bold text-green-600 mb-2">24/7</p>
                <p className="text-gray-600 font-semibold">Client Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Work with Our Team?</h2>
          <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
            Let us help you streamline your accounting, ensure compliance, and focus on growing your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all"
            >
              Get Started
            </Link>
            <Link
              href="/services"
              className="inline-block bg-white/10 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/30"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
