"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { submitQuoteRequest } from "@/app/actions/quote-request";

interface ReCaptchaWindow extends Window {
  grecaptcha?: {
    ready: (callback: () => void) => void;
    execute: (siteKey: string, options: { action: string }) => Promise<string>;
  };
}

const SERVICES = [
  { id: "bookkeeping", label: "Bookkeeping & Accounting Setup" },
  { id: "financial-reporting", label: "Financial Reporting & Analysis" },
  { id: "tax-compliance", label: "Tax & Compliance Services (GRA)" },
  { id: "payroll", label: "Payroll Management" },
  { id: "company-secretarial", label: "Company Secretarial & RGD Services" },
  { id: "advisory", label: "Advisory & Consulting" },
  { id: "audit-prep", label: "Audit Preparation" },
];

const BUDGET_RANGES = [
  { id: "under-500", label: "Under GHS ₵500" },
  { id: "500-1000", label: "GHS ₵500 - ₵1,000" },
  { id: "1000-5000", label: "GHS ₵1,000 - ₵5,000" },
  { id: "5000-plus", label: "GHS ₵5,000+" },
  { id: "not-sure", label: "Not sure yet" },
];

const TIMELINES = [
  { id: "immediate", label: "Immediate (this week)" },
  { id: "two-weeks", label: "Within 2 weeks" },
  { id: "this-month", label: "This month" },
  { id: "flexible", label: "Flexible / Not urgent" },
];

export default function QuotePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    services: [] as string[],
    budget: "",
    timeline: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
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

  const handleServiceChange = (serviceId: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((s) => s !== serviceId)
        : [...prev.services, serviceId],
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      // Validate form fields
      if (!formData.name || !formData.email || !formData.company || !formData.services.length || !formData.budget || !formData.timeline) {
        setErrorMessage("Please fill in all required fields");
        setSubmitStatus("error");
        setIsSubmitting(false);
        return;
      }

      // Get reCAPTCHA token
      const grecaptchaWindow = window as ReCaptchaWindow;
      if (!grecaptchaWindow.grecaptcha) {
        setErrorMessage("reCAPTCHA is not loaded. Please refresh the page.");
        setSubmitStatus("error");
        setIsSubmitting(false);
        return;
      }

      const recaptchaToken = await grecaptchaWindow.grecaptcha.execute(
        process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!,
        { action: "submit" }
      );

      // Submit form with reCAPTCHA token
      const result = await submitQuoteRequest({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        services: formData.services,
        budget: formData.budget,
        timeline: formData.timeline,
        recaptchaToken,
      });

      if (result.success) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          company: "",
          services: [],
          budget: "",
          timeline: "",
        });
      } else {
        setErrorMessage(result.error || "Failed to submit quote request. Please try again.");
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Quote request error:", error);
      setErrorMessage("An unexpected error occurred. Please try again.");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
            Request a Quote
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get a customized quote for our accounting and tax services. Fill out the details below
            and we&apos;ll prepare a comprehensive proposal tailored to your business needs.
          </p>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-6">Your Information</h2>

              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company/Business Name *
                  </label>
                  <Input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your business name"
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Services Selection */}
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-6">Services Required *</h2>
              <p className="text-gray-600 mb-4">Select one or more services you&apos;re interested in</p>

              <div className="space-y-3">
                {SERVICES.map((service) => (
                  <label key={service.id} className="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <Checkbox
                      checked={formData.services.includes(service.id)}
                      onCheckedChange={() => handleServiceChange(service.id)}
                    />
                    <span className="text-gray-700">{service.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-6">Budget Range *</h2>

              <Select value={formData.budget} onValueChange={(value) => setFormData({ ...formData, budget: value })}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select your budget range" />
                </SelectTrigger>
                <SelectContent>
                  {BUDGET_RANGES.map((range) => (
                    <SelectItem key={range.id} value={range.id}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Timeline */}
            <div>
              <h2 className="text-2xl font-bold text-navy-900 mb-6">Timeline *</h2>

              <Select value={formData.timeline} onValueChange={(value) => setFormData({ ...formData, timeline: value })}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="When do you need to get started?" />
                </SelectTrigger>
                <SelectContent>
                  {TIMELINES.map((timeline) => (
                    <SelectItem key={timeline.id} value={timeline.id}>
                      {timeline.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                <p className="font-semibold">Quote Request Submitted!</p>
                <p className="text-sm mt-1">Thank you for your interest. We&apos;ll prepare a customized quote and send it to your email within 24-48 hours.</p>
              </div>
            )}

            {submitStatus === "error" && errorMessage && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                <p className="font-semibold">Error</p>
                <p className="text-sm mt-1">{errorMessage}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-navy-900 hover:bg-navy-800 text-white"
              size="lg"
            >
              {isSubmitting ? "Submitting..." : "Request Quote"}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              This site is protected by reCAPTCHA and the Google{" "}
              <a href="https://policies.google.com/privacy" className="hover:underline">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="https://policies.google.com/terms" className="hover:underline">
                Terms of Service
              </a>{" "}
              apply.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
