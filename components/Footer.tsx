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

  // Load reCAPTCHA script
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

      const result = await subscribeToNewsletter({
        email,
        recaptchaToken,
      });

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
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-8 md:p-10">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Tiqbooks</h3>
            <p className="text-white/80 mb-4">
              Precision accounting services for Ghana&apos;s growing businesses.
            </p>
            <div className="space-y-2 text-sm text-white/70">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>
                  Accra, Ghana<br />
                  (Address details coming soon)
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white/80 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/80 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-white/80 hover:text-white transition-colors">
                  Team
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/80 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-white/80 hover:text-white transition-colors">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-white/80 hover:text-white transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Payment & Resources */}
          <div>
            <h4 className="font-semibold mb-4">Payment Options</h4>
            <div className="space-y-3 text-white/80">
              <div>
                <p className="font-semibold mb-2">MTN Mobile Money (MoMo)</p>
                <div className="w-32 h-32 bg-white rounded-lg p-2 mb-2">
                  <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                    <span className="text-xs text-gray-500 text-center px-2">MoMo QR Code</span>
                  </div>
                </div>
                <p className="text-xs text-white/70">
                  Scan to pay via MTN Mobile Money
                </p>
              </div>
            </div>
            <h4 className="font-semibold mb-4 mt-6">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.icag.org.gh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors flex items-center space-x-1"
                >
                  <span>ICAG</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.gra.gov.gh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors flex items-center space-x-1"
                >
                  <span>Ghana Revenue Authority</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://rgd.gov.gh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors flex items-center space-x-1"
                >
                  <span>Registrar General&apos;s Department</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-white/80 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white/80 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-white/80 hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-white/80 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-white/80">+233 XX XXX XXXX</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <a
                  href="mailto:info@tiqbooks.com"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  info@tiqbooks.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="https://x.com/tiqbooks"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center hover:border-navy-200 hover:bg-white/5 transition-all group"
                aria-label="Follow us on X (Twitter)"
              >
                <Twitter className="w-5 h-5 text-white/70 group-hover:text-navy-200 transition-colors" />
              </a>
              <a
                href="https://linkedin.com/company/tiqbooks"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center hover:border-navy-200 hover:bg-white/5 transition-all group"
                aria-label="Follow us on LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-white/70 group-hover:text-navy-200 transition-colors" />
              </a>
              <a
                href="https://youtube.com/@tiqbooks"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center hover:border-navy-200 hover:bg-white/5 transition-all group"
                aria-label="Follow us on YouTube"
              >
                <Youtube className="w-5 h-5 text-white/70 group-hover:text-navy-200 transition-colors" />
              </a>
              <a
                href="https://facebook.com/tiqbooks"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center hover:border-navy-200 hover:bg-white/5 transition-all group"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5 text-white/70 group-hover:text-navy-200 transition-colors" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/70">
          <p>&copy; {new Date().getFullYear()} Tiqbooks. All rights reserved.</p>
          <p className="mt-2">Adhering to ICAG standards | Serving businesses across Ghana</p>
        </div>
      </div>
    </footer>
  );
}
