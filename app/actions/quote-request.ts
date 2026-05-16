"use server";

import { sendEmail, quoteRequestTemplate, quoteConfirmationTemplate } from "@/lib/email";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { saveLead } from "@/app/actions/leads";
import { syncContactToBrevo, BREVO_LISTS } from "@/lib/brevo-contacts";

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
    if (!data.name || !data.email || !data.company || !data.services.length || !data.budget || !data.timeline) {
      return { success: false, error: "All fields are required" };
    }

    const isValidCaptcha = await verifyRecaptcha(data.recaptchaToken);
    if (!isValidCaptcha) {
      return { success: false, error: "reCAPTCHA verification failed. Please try again." };
    }

    // Admin notification
    const adminEmail = await sendEmail({
      to: "info@tiqbooks.com",
      subject: `New Quote Request from ${data.name}`,
      html: quoteRequestTemplate(data.name, data.email, data.company, data.services, data.budget, data.timeline),
    });

    if (!adminEmail.success) {
      console.error("Failed to send admin email:", adminEmail.error);
      return { success: false, error: "Failed to submit quote request. Please try again." };
    }

    // Confirmation to user
    await sendEmail({
      to: data.email,
      subject: "Quote Request Received - Tiqbooks",
      html: quoteConfirmationTemplate(data.name),
    });

    // Save to Supabase and add to Brevo quotes list (automation handles the 48h follow-up)
    try {
      await saveLead({
        name: data.name,
        email: data.email,
        form_type: "quote",
        message: `Company: ${data.company}\nBudget: ${data.budget}\nTimeline: ${data.timeline}`,
        services_interested: data.services,
      });
      await syncContactToBrevo(
        data.name,
        data.email,
        { FORM_TYPE: "quote", COMPANY: data.company },
        [BREVO_LISTS.QUOTES()]
      );
    } catch (err) {
      console.error("Failed to save quote lead:", err);
    }

    return {
      success: true,
      message: "Your quote request has been received. We'll prepare a customised quote and get back to you within 24-48 hours.",
    };
  } catch (error) {
    console.error("Quote request error:", error);
    return { success: false, error: "An unexpected error occurred. Please try again." };
  }
}
