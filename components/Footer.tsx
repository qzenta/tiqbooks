"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink, Twitter, Linkedin, Youtube, Facebook } from "lucide-react";
import { subscribeToNewsletter } from "@/app/actions/newsletter";

interface ReCaptchaWindow extends Window {
  grecaptcha?: {
    ready: (callback: () => void) => void;
    execute: (siteKey: string, options: { action: string }) => Promise<string>;
  };
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      const grecaptchaWindow = window as ReCaptchaWindow;
      if (!grecaptchaWindow.grecaptcha) {
        setSubmitStatus("error");
        setIsSubmitting(false);
        return;
      }
      const recaptchaToken = await grecaptchaWindow.grecaptcha.execute(
        process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!,
        { action: "newsletter" }
      );
      const result = await subscribeToNewsletter({ email, recaptchaToken });
      if (result.success) {
        setSubmitStatus("success");
        setEmail("");
        setTimeout(() => setSubmitStatus("idle"), 3000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Newsletter signup error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Newsletter Section */}
        <div className="mb-12 pb-12 border-b border-white/10">
          <div className="bg-gradient-to-r from-green-700 to-green-600 rounded-lg p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">Stay Updated</h3>
                <p className="text-white/90 mb-2">
                  Get weekly insights on Ghana tax updates, compliance tips, and accounting best practices.
                </p>
                <p className="text-sm text-white/80">Join 500+ business owners receiving our newsletter.</p>
              </div>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 border border-white/30"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 bg-navy-900 text-white rounded-lg font-semibold hover:bg-navy-800 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? "..." : "Subscribe"}
                  </button>
                </div>
                {submitStatus === "success" && (
                  <p className="text-sm text-white/90">✓ Thanks for subscribing!</p>
                )}
                {submitStatus === "error" && (
                  <p className="text-sm text-red-200">Something went wrong. Please try again.</p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer Grid — 5 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">

          {/* Column 1: Brand + Social */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-3">
              <span className="text-2xl font-bold text-white">Tiqbooks</span>
            </Link>
            <p className="text-white/70 text-sm mb-4 leading-relaxed">
              Precision accounting services for Ghana&apos;s growing businesses. Digital-first, compliance-focused.
            </p>
            <div className="flex items-start space-x-2 text-sm text-white/60 mb-5">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-400" />
              <span>Accra, Ghana</span>
            </div>
            <div className="flex space-x-3">
              <a href="https://x.com/tiqbooks" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-600 flex items-center justify-center transition-colors"
                aria-label="X (Twitter)">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com/company/tiqbooks" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-600 flex items-center justify-center transition-colors"
                aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com/@tiqbooks" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-600 flex items-center justify-center transition-colors"
                aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://facebook.com/tiqbooks" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-green-600 flex items-center justify-center transition-colors"
                aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-green-400 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Locations", href: "/locations" },
                { label: "Resources", href: "/resources" },
                { label: "Pricing", href: "/pricing" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/75 hover:text-white hover:text-green-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-green-400 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-white/75 hover:text-green-300 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white/75 hover:text-green-300 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-white/75 hover:text-green-300 transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-white/75 hover:text-green-300 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>

            <h4 className="text-sm font-semibold uppercase tracking-wider text-green-400 mb-4 mt-6">Regulators</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://www.icag.org.gh" target="_blank" rel="noopener noreferrer"
                  className="text-white/75 hover:text-green-300 transition-colors flex items-center gap-1">
                  ICAG <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://www.gra.gov.gh" target="_blank" rel="noopener noreferrer"
                  className="text-white/75 hover:text-green-300 transition-colors flex items-center gap-1">
                  Ghana Revenue Authority <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://rgd.gov.gh" target="_blank" rel="noopener noreferrer"
                  className="text-white/75 hover:text-green-300 transition-colors flex items-center gap-1">
                  Registrar General&apos;s Dept <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-green-400 mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" />
                <span className="text-white/75">+233 XX XXX XXXX</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" />
                <a href="mailto:info@tiqbooks.com" className="text-white/75 hover:text-green-300 transition-colors">
                  info@tiqbooks.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Payment */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-green-400 mb-4">Payment</h4>
            <p className="text-sm font-medium text-white/80 mb-2">MTN Mobile Money</p>
            <div className="w-28 h-28 bg-white rounded-lg p-2 mb-2">
              <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                <span className="text-xs text-gray-500 text-center px-1">MoMo QR Code</span>
              </div>
            </div>
            <p className="text-xs text-white/60">Scan to pay via MTN MoMo</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-white/50">
              &copy; {new Date().getFullYear()} Tiqbooks. All rights reserved. Serving businesses across all 16 regions of Ghana.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/50">
              <a href="https://qzenta.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 transition-colors">Powered by Qzenta</a>
              <span className="text-white/20">|</span>
              <Link href="/privacy" className="hover:text-green-400 transition-colors">Privacy Policy</Link>
              <span className="text-white/20">|</span>
              <Link href="/terms" className="hover:text-green-400 transition-colors">Terms of Service</Link>
              <span className="text-white/20">|</span>
              <Link href="/cookies" className="hover:text-green-400 transition-colors">Cookie Policy</Link>
              <span className="text-white/20">|</span>
              <Link href="/faq" className="hover:text-green-400 transition-colors">FAQ</Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
