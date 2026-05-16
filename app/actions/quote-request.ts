"use server";

import { sendEmail, quoteRequestTemplate, quoteConfirmationTemplate } from "@/lib/email";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { saveLead } from "@/app/actions/leads";
import { sendAdminAlert } from "@/app/actions/follow-ups";

export interface QuoteRequestData {
  name: string;
  email: string;
  company: string;
  services: string[];
  budget: string;
  timeline: string;
  recaptchaToken: string;
}

export async function submitQuoteRequest(data: QuoteRequestData) {
  try {
    // Validate input
    if (!data.name || !data.email || !data.company || !data.services.length || !data.budget || !data.timeline) {
      return {
        success: false,
        error: "All fields are required",
      };
    }

    // Validate reCAPTCHA
    const isValidCaptcha = await verifyRecaptcha(data.recaptchaToken);
    if (!isValidCaptcha) {
      return {
        success: false,
        error: "reCAPTCHA verification failed. Please try again.",
      };
    }

    // Send admin notification
    const adminEmail = await sendEmail({
      to: "info@tiqbooks.com",
      subject: `New Quote Request from ${data.name}`,
      html: quoteRequestTemplate(data.name, data.email, data.company, data.services, data.budget, data.timeline),
    });

    if (!adminEmail.success) {
      console.error("Failed to send admin email:", adminEmail.error);
      return {
        success: false,
        error: "Failed to submit quote request. Please try again.",
      };
    }

    // Send confirmation to user
    const userEmail = await sendEmail({
      to: data.email,
      subject: "Quote Request Received - Tiqbooks",
      html: quoteConfirmationTemplate(data.name),
    });

    if (!userEmail.success) {
      console.error("Failed to send confirmation email:", userEmail.error);
      // Still return success since admin email was sent
    }

    // Save lead to database with services_interested
    try {
      const savedLead = await saveLead({
        name: data.name,
        email: data.email,
        form_type: "quote",
        message: `Company: ${data.company}\nBudget: ${data.budget}\nTimeline: ${data.timeline}`,
        services_interested: data.services,
      });

      // Send admin alert for quote requests
      if (savedLead && Array.isArray(savedLead) && savedLead[0]) {
        await sendAdminAlert(savedLead[0].id, data.email, data.company);
      }
    } catch (err) {
      console.error("Failed to save quote lead or send alert:", err);
      // Don't fail the submission, just log the error
    }

    return {
      success: true,
      message: "Your quote request has been received. We'll prepare a customized quote and get back to you within 24-48 hours.",
    };
  } catch (error) {
    console.error("Quote request error:", error);
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    };
  }
}
