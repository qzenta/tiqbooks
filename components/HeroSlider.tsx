"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "Precision Bookkeeping & Payroll",
    subtitle: "QuickBooks & Sage Expertise",
    description: "Expert bookkeeping and payroll management services powered by QuickBooks and Sage. Accurate financial records for Ghanaian businesses.",
    backgroundImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80",
    alignment: "left",
    overlay: "bg-gradient-to-r from-navy-900/50 to-transparent",
    brightness: "brightness-75",
    hasDarkBackground: true,
  },
  {
    id: 2,
    title: "Draftworx Financials & IFRS Compliance",
    subtitle: "Professional Financial Reporting",
    description: "IFRS-compliant financial statements and comprehensive reporting using Draftworx. Trusted by leading businesses in Ghana.",
    backgroundImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80",
    alignment: "right",
    overlay: "bg-gradient-to-l from-navy-900/50 to-transparent",
    brightness: "brightness-75",
    hasDarkBackground: true,
  },
  {
    id: 3,
    title: "RGD Secretarial & GRA Tax Advisory",
    subtitle: "Complete Compliance Solutions",
    description: "Complete RGD compliance and GRA tax advisory services. Act 992 compliance, Annual Returns, and tax filing expertise.",
    backgroundImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1920&q=80",
    alignment: "center",
    overlay: "bg-navy-900/50",
    brightness: "brightness-75",
    hasDarkBackground: true,
  },
];

export default function HeroSlider() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!api || !mounted) {
      return;
    }

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api, mounted]);

  useEffect(() => {
    if (!api || !mounted) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [api, mounted]);

  if (!mounted) {
    return (
      <section className="relative min-h-[90vh] w-full overflow-hidden">
        <div className="h-full w-full bg-navy-900 flex items-center justify-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full h-full"
      >
        <CarouselContent className="h-[90vh]">
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id} className="h-full">
              <div
                className={`relative h-full w-full bg-cover bg-center bg-no-repeat object-cover ${slide.brightness || "brightness-100"}`}
                style={{
                  backgroundImage: `url(${slide.backgroundImage})`,
                }}
              >
                {/* Full Slide Overlay */}
                <div className={`absolute inset-0 ${slide.overlay}`} />
                
                {/* Content */}
                <div className={`relative z-10 h-full flex items-center ${
                  slide.alignment === "left" ? "justify-start" : 
                  slide.alignment === "right" ? "justify-end" : 
                  "justify-center"
                }`}>
                  <div className={`w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${
                    slide.alignment === "left" ? "text-left" : 
                    slide.alignment === "right" ? "text-right" : 
                    "text-center"
                  }`}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      key={slide.id}
                      className={`max-w-xl relative ${
                        slide.alignment === "left" ? "ml-0" : 
                        slide.alignment === "right" ? "ml-auto" : 
                        "mx-auto"
                      }`}
                    >
                      {/* Text Scrim Overlay */}
                      <div className={`absolute inset-0 rounded-lg -z-10 ${
                        slide.hasDarkBackground 
                          ? "bg-black/40" 
                          : "bg-gradient-to-b from-white/80 to-transparent"
                      }`} />
                      
                      <div className="relative p-6">
                        <h1 className={`text-3xl md:text-4xl font-bold mb-3 leading-tight ${
                          slide.hasDarkBackground ? "text-white" : "text-navy-900"
                        }`} style={{ textShadow: slide.hasDarkBackground ? "2px 2px 4px rgba(0,0,0,0.5)" : "none" }}>
                          {slide.title}
                        </h1>
                        {slide.subtitle && (
                          <p className={`text-lg leading-relaxed mb-3 font-medium ${
                            slide.hasDarkBackground ? "text-white/90" : "text-navy-800"
                          }`} style={{ textShadow: slide.hasDarkBackground ? "1px 1px 2px rgba(0,0,0,0.3)" : "none" }}>
                            {slide.subtitle}
                          </p>
                        )}
                        <p className={`text-base mb-6 ${
                          slide.hasDarkBackground ? "text-white/90" : "text-gray-700"
                        }`} style={{ textShadow: slide.hasDarkBackground ? "1px 1px 2px rgba(0,0,0,0.3)" : "none" }}>
                          {slide.description}
                        </p>
                        <div className={slide.alignment === "right" ? "flex justify-end" : slide.alignment === "left" ? "flex justify-start" : "flex justify-center"}>
                          <Link href="/contact">
                            <Button
                              size="lg"
                              className="bg-white text-navy-900 hover:bg-white/90 text-base px-6 py-4 h-auto font-semibold shadow-xl hover:shadow-2xl transition-all min-h-[44px] min-w-[140px]"
                            >
                              Get Started
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex left-4 text-white border-white/30 hover:border-white hover:bg-white/10" />
        <CarouselNext className="hidden md:flex right-4 text-white border-white/30 hover:border-white hover:bg-white/10" />
      </Carousel>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={`h-2 rounded-full transition-all ${
              index === current
                ? "w-8 bg-white"
                : "w-2 bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
