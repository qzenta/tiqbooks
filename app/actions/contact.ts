"use server";

import { sendEmail, contactFormTemplate, contactConfirmationTemplate } from "@/lib/email";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { saveLead } from "@/app/actions/leads";
import { syncContactToBrevo, BREVO_LISTS } from "@/lib/brevo-contacts";

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  recaptchaToken: string;
}

export async function submitContactForm(data: ContactFormData) {
  try {
    // Validate input
    if (!data.name || !data.email || !data.subject || !data.message) {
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
      subject: `New Contact Form: ${data.subject}`,
      html: contactFormTemplate(data.name, data.email, data.subject, data.message),
    });

    if (!adminEmail.success) {
      console.error("Failed to send admin email:", adminEmail.error);
      return {
        success: false,
        error: "Failed to send message. Please try again.",
      };
    }

    // Send confirmation to user
    const userEmail = await sendEmail({
      to: data.email,
      subject: "We've Received Your Message - Tiqbooks",
      html: contactConfirmationTemplate(data.name),
    });

    if (!userEmail.success) {
      console.error("Failed to send confirmation email:", userEmail.error);
      // Still return success since admin email was sent
    }

    // Save lead to database and sync to Brevo
    try {
      await saveLead({
        name: data.name,
        email: data.email,
        form_type: "contact",
        message: `${data.subject}\n\n${data.message}`,
      });
      await syncContactToBrevo(data.name, data.email, { FORM_TYPE: "contact" }, [BREVO_LISTS.CONTACTS()]);
    } catch (err) {
      console.error("Failed to save contact lead:", err);
    }

    return {
      success: true,
      message: "Thank you! Your message has been sent. We'll be in touch soon.",
    };
  } catch (error) {
    console.error("Contact form error:", error);
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    };
  }
}
