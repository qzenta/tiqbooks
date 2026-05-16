"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Cookie } from "lucide-react";

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const cookieConsent = localStorage.getItem("cookieConsent");
    if (!cookieConsent) {
      // Show banner after a short delay for better UX
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto bg-navy-900 text-white rounded-lg shadow-2xl border border-navy-800 p-6 md:p-8 relative">
        <button
          onClick={handleDecline}
          className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
          aria-label="Close cookie banner"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 pr-8">
          <div className="flex-shrink-0">
            <Cookie className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">We Use Cookies</h3>
            <p className="text-sm text-white/90 leading-relaxed">
              We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. 
              By clicking &quot;Accept,&quot; you consent to our use of cookies. Learn more in our{" "}
              <a href="/cookies" className="underline hover:text-white/80 transition-colors">
                Cookie Policy
              </a>.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Button
              onClick={handleAccept}
              className="bg-white text-navy-900 hover:bg-white/90 font-semibold px-6 py-2 min-h-[44px] min-w-[100px]"
            >
              Accept
            </Button>
            <Button
              onClick={handleDecline}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 font-semibold px-6 py-2 min-h-[44px] min-w-[100px]"
            >
              Decline
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
