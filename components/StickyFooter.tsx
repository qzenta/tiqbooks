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

  if (!mounted) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-500 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 group"
      aria-label="Chat with us on WhatsApp"
    >
      <div className="relative flex-shrink-0">
        <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        <div className="absolute inset-0 w-2 h-2 bg-white rounded-full animate-ping opacity-75" />
      </div>
      <span className="text-xs font-semibold whitespace-nowrap">Chat on WhatsApp</span>
      <MessageCircle className="w-5 h-5 flex-shrink-0" />
    </a>
  );
}
