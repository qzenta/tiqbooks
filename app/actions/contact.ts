"use server";

import { sendEmail, contactFormTemplate, contactConfirmationTemplate } from "@/lib/email";
import { verifyRecaptcha } from "@/lib/recaptcha";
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
    if (!data.name || !data.email || !data.subject || !data.message) {
      return { success: false, error: "All fields are required" };
    }

    const isValidCaptcha = await verifyRecaptcha(data.recaptchaToken);
    if (!isValidCaptcha) {
      return { success: false, error: "reCAPTCHA verification failed. Please try again." };
    }

    const adminEmail = await sendEmail({
      to: "info@tiqbooks.com",
      subject: `New Contact Form: ${data.subject}`,
      html: contactFormTemplate(data.name, data.email, data.subject, data.message),
    });

    if (!adminEmail.success) {
      return { success: false, error: "Failed to send message. Please try again." };
    }

    await sendEmail({
      to: data.email,
      subject: "We've Received Your Message - Tiqbooks",
      html: contactConfirmationTemplate(data.name),
    });

    await syncContactToBrevo(data.name, data.email, { FORM_TYPE: "contact" }, [BREVO_LISTS.CONTACTS()]);

    return { success: true, message: "Thank you! Your message has been sent. We'll be in touch soon." };
  } catch (error) {
    console.error("Contact form error:", error);
    return { success: false, error: "An unexpected error occurred. Please try again." };
  }
}
