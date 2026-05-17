"use client";

import { useState, useEffect } from "react";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContactForm } from "@/app/actions/contact";

interface ReCaptchaWindow extends Window {
  grecaptcha?: {
    ready: (callback: () => void) => void;
    execute: (siteKey: string, options: { action: string }) => Promise<string>;
  };
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      // Validate form fields
      if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        setErrorMessage("All fields are required");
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
      const result = await submitContactForm({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        recaptchaToken,
      });

      if (result.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setErrorMessage(result.error || "Failed to send message. Please try again.");
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setErrorMessage("An unexpected error occurred. Please try again.");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="pt-16">
      {/* Hero Banner */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,45,20,0.75)" }} />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.5)" }}>
              Get in Touch
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Ready to streamline your financial operations? Contact us for a personalised quote in Ghanaian Cedis (GHS ₵).
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Contact Details with Image */}
            <div>
              {/* Office Visual */}
              <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
                <div
                  className="w-full h-64 flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #003d22 0%, #006B3F 55%, #FCD116 100%)" }}
                >
                  <div className="text-center text-white">
                    <div className="text-5xl font-black opacity-30 mb-2">TQ</div>
                    <div className="text-lg font-semibold opacity-80">Tiqbooks Ghana</div>
                    <div className="text-sm opacity-60 mt-1">Accra · Kumasi · Takoradi</div>
                  </div>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">
                Contact Information
              </h2>
              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900 mb-1">Location</h3>
                    <p className="text-gray-600">
                      Find us near Airport Residential Area, Accra, Ghana
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      (Full address details coming soon)
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900 mb-1">Phone</h3>
                    <p className="text-gray-600">
                      <a href="tel:+233XXXXXXXXX" className="hover:text-navy-900 transition-colors">
                        +233 XX XXX XXXX
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900 mb-1">Email</h3>
                    <p className="text-gray-600">
                      <a href="mailto:info@tiqbooks.com" className="hover:text-navy-900 transition-colors">
                        info@tiqbooks.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-900 mb-1">WhatsApp</h3>
                    <a
                      href="https://wa.me/233XXXXXXXXX"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block"
                    >
                      <Button className="bg-green-600 hover:bg-green-700 text-white min-h-[44px]">
                        Chat on WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              </div>

              {/* MTN MoMo QR Code */}
              <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-navy-900 mb-3">MTN Mobile Money Payment</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Scan to pay via MTN Mobile Money (MoMo)
                </p>
                <div className="w-48 h-48 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center p-4">
                  <div className="w-full h-full bg-gray-100 rounded flex items-center justify-center">
                    {/* Replace this placeholder with actual MoMo QR code image */}
                    <div className="text-center">
                      <div className="w-32 h-32 bg-white border border-gray-300 rounded mx-auto mb-2 flex items-center justify-center">
                        <span className="text-xs text-gray-500 px-2 text-center">MoMo QR Code</span>
                      </div>
                      <p className="text-xs text-gray-500">Scan with MTN MoMo app</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-100">
              <h2 className="text-3xl font-bold text-navy-900 mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Name *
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
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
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
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Subject *
                  </label>
                  <Input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g., Inquiry about bookkeeping services"
                    className="w-full"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your needs and how we can help..."
                    className="w-full min-h-[150px]"
                  />
                </div>

                {submitStatus === "success" && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                    <p className="font-semibold">Message sent successfully!</p>
                    <p className="text-sm mt-1">We&apos;ll review your message and get back to you soon.</p>
                  </div>
                )}

                {submitStatus === "error" && errorMessage && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                    <p className="font-semibold">Error</p>
                    <p className="text-sm mt-1">{errorMessage}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-navy-900 hover:bg-navy-800 text-white"
                  size="lg"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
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
          </div>
        </div>
      </section>
    </main>
  );
}
