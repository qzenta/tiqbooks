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
    imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=80",
    overlayColor: "rgba(0, 45, 20, 0.72)",
    fallbackGradient: "linear-gradient(135deg, #003d22 0%, #006B3F 55%, #0a8a5c 100%)",
    alignment: "left",
  },
  {
    id: 2,
    title: "Draftworx Financials & IFRS Compliance",
    subtitle: "Professional Financial Reporting",
    description: "IFRS-compliant financial statements and comprehensive reporting using Draftworx. Trusted by leading businesses in Ghana.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80",
    overlayColor: "rgba(5, 10, 35, 0.72)",
    fallbackGradient: "linear-gradient(135deg, #0a0f2e 0%, #0f3460 50%, #0f766e 100%)",
    alignment: "right",
  },
  {
    id: 3,
    title: "RGD Secretarial & GRA Tax Advisory",
    subtitle: "Complete Compliance Solutions",
    description: "Complete RGD compliance and GRA tax advisory services. Act 992 compliance, Annual Returns, and tax filing expertise.",
    imageUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80",
    overlayColor: "rgba(0, 40, 15, 0.72)",
    fallbackGradient: "linear-gradient(135deg, #003d22 0%, #006B3F 55%, #0a8a5c 100%)",
    alignment: "center",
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
                className="relative h-full w-full"
                style={{
                  backgroundImage: `url(${slide.imageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "#003d22",
                }}
              >
                {/* Semi-transparent brand-color overlay */}
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: slide.overlayColor }}
                />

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
                      <div className="relative p-6">
                        <h1
                          className="text-3xl md:text-5xl font-bold mb-3 leading-tight text-white"
                          style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.6)" }}
                        >
                          {slide.title}
                        </h1>
                        {slide.subtitle && (
                          <p
                            className="text-lg leading-relaxed mb-3 font-semibold text-green-300"
                            style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.4)" }}
                          >
                            {slide.subtitle}
                          </p>
                        )}
                        <p
                          className="text-base mb-6 text-white/90"
                          style={{ textShadow: "1px 1px 4px rgba(0,0,0,0.4)" }}
                        >
                          {slide.description}
                        </p>
                        <div className={
                          slide.alignment === "right" ? "flex justify-end" :
                          slide.alignment === "left" ? "flex justify-start" :
                          "flex justify-center"
                        }>
                          <Link href="/contact">
                            <Button
                              size="lg"
                              className="bg-green-600 text-white hover:bg-green-500 text-base px-6 py-4 h-auto font-semibold shadow-xl hover:shadow-2xl transition-all min-h-[44px] min-w-[140px] border-2 border-white/30"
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
