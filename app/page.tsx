import HeroSlider from "@/components/HeroSlider";
import Partners from "@/components/Partners";
import TrustBar from "@/components/TrustBar";
import TechStack from "@/components/TechStack";
import ServiceGrid from "@/components/ServiceGrid";
import ResourcesPreview from "@/components/ResourcesPreview";
import QuickFAQ from "@/components/QuickFAQ";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tiqbooks | Expert Accounting, Tax & RGD Services in Ghana",
  description: "Tiqbooks provides tech-driven accounting, tax, and RGD secretarial services for SMEs across Ghana. Expert bookkeeping, GRA compliance, and financial reporting.",
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "name": "Tiqbooks",
    "url": "https://www.tiqbooks.com",
    "logo": "https://www.tiqbooks.com/logo.png",
    "image": "https://www.tiqbooks.com/og-image.jpg",
    "description": "Expert bookkeeping, Draftworx financials, RGD secretarial, and GRA tax compliance services in Ghana.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Placeholder St, Airport Residential Area",
      "addressLocality": "Accra",
      "addressRegion": "Greater Accra",
      "addressCountry": "GH"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "5.6037",
      "longitude": "-0.1870"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Accounting Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "RGD Company Secretarial" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "GRA Tax Compliance" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Draftworx Financial Reporting" } }
      ]
    },
    "areaServed": "Ghana",
    "priceRange": "GHS",
    "paymentAccepted": "MTN Mobile Money, Bank Transfer, Cash"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <HeroSlider />
        <Partners />
        <TrustBar />
        <TechStack />
        <ServiceGrid />
        <ResourcesPreview />
        <QuickFAQ />
        <Testimonials />
        <CTA />
      </main>
    </>
  );
}
