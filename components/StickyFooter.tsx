"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

export default function StickyFooter() {
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const consent = localStorage.getItem("cookieConsent");
    if (consent === "accepted") {
      setCookieAccepted(true);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setCookieAccepted(true);
  };

  // WhatsApp number - replace with actual number
  const whatsappNumber = "233XXXXXXXXX"; // Replace with actual number
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  // Prevent hydration mismatch by not rendering cookie state until mounted
  if (!mounted) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-navy-200/50 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0"></div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 flex-shrink-0 min-h-[36px] sm:min-h-[44px]"
              aria-label="Chat with us on WhatsApp"
            >
              <div className="relative flex-shrink-0">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-2 h-2 bg-white rounded-full animate-ping opacity-75"></div>
              </div>
              <span className="text-[10px] sm:text-xs font-medium whitespace-nowrap">
                We&apos;re Online
              </span>
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-navy-200/50 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          {/* Left Side - Cookie Policy */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            {!cookieAccepted ? (
              <>
                <p className="text-[10px] sm:text-xs text-gray-600 leading-tight hidden sm:inline">
                  We use cookies to improve your experience.{" "}
                  <button
                    onClick={handleAcceptCookies}
                    className="text-navy-600 hover:text-navy-900 underline font-medium transition-colors"
                  >
                    Accept
                  </button>
                  {" · "}
                  <Link
                    href="/cookies"
                    className="text-navy-600 hover:text-navy-900 underline transition-colors"
                  >
                    Policy
                  </Link>
                </p>
                {/* Mobile: Icon-only or very compact */}
                <div className="flex items-center gap-1.5 sm:hidden">
                  <button
                    onClick={handleAcceptCookies}
                    className="text-[10px] text-navy-600 hover:text-navy-900 underline font-medium transition-colors px-1 py-0.5"
                    aria-label="Accept cookies"
                  >
                    Accept
                  </button>
                  <span className="text-[10px] text-gray-500">·</span>
                  <Link
                    href="/cookies"
                    className="text-[10px] text-navy-600 hover:text-navy-900 underline transition-colors px-1 py-0.5"
                    aria-label="Cookie policy"
                  >
                    Policy
                  </Link>
                </div>
              </>
            ) : (
              <Link
                href="/cookies"
                className="text-[10px] sm:text-xs text-gray-500 hover:text-gray-700 transition-colors hidden sm:inline"
              >
                Cookie Policy
              </Link>
            )}
          </div>

          {/* Right Side - WhatsApp Live Chat Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 flex-shrink-0 min-h-[36px] sm:min-h-[44px] group"
            aria-label="Chat with us on WhatsApp"
          >
            {/* Pulse Animation Dot */}
            <div className="relative flex-shrink-0">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <div className="absolute inset-0 w-2 h-2 bg-white rounded-full animate-ping opacity-75"></div>
            </div>
            <span className="text-[10px] sm:text-xs font-medium whitespace-nowrap">
              We&apos;re Online
            </span>
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}
