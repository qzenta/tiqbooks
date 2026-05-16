"use server";

import { sendEmail, newsletterWelcomeTemplate } from "@/lib/email";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { syncContactToBrevo, BREVO_LISTS } from "@/lib/brevo-contacts";

export interface NewsletterSignupData {
  email: string;
  name?: string;
  recaptchaToken: string;
}

export async function subscribeToNewsletter(data: NewsletterSignupData) {
  try {
    if (!data.email) return { success: false, error: "Email address is required" };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return { success: false, error: "Please enter a valid email address" };
    }

    const isValidCaptcha = await verifyRecaptcha(data.recaptchaToken);
    if (!isValidCaptcha) {
      return { success: false, error: "reCAPTCHA verification failed. Please try again." };
    }

    const subscriberName = data.name || data.email.split("@")[0];

    const welcomeEmail = await sendEmail({
      to: data.email,
      subject: "Welcome to Tiqbooks Newsletter",
      html: newsletterWelcomeTemplate(subscriberName),
    });

    if (!welcomeEmail.success) {
      return { success: false, error: "Failed to subscribe. Please try again." };
    }

    await syncContactToBrevo(subscriberName, data.email, { FORM_TYPE: "newsletter" }, [BREVO_LISTS.NEWSLETTER()]);

    return {
      success: true,
      message: "Thank you for subscribing! Check your email for a welcome message.",
    };
  } catch (error) {
    console.error("Newsletter signup error:", error);
    return { success: false, error: "An unexpected error occurred. Please try again." };
  }
}
