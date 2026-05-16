"use server";

import { sendEmail, newsletterWelcomeTemplate } from "@/lib/email";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { saveLead } from "@/app/actions/leads";
import { syncContactToBrevo, BREVO_LISTS } from "@/lib/brevo-contacts";

export interface NewsletterSignupData {
  email: string;
  name?: string;
  recaptchaToken: string;
}

export async function subscribeToNewsletter(data: NewsletterSignupData) {
  try {
    // Validate input
    if (!data.email) {
      return {
        success: false,
        error: "Email address is required",
      };
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        error: "Please enter a valid email address",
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

    // Extract name from email if not provided
    const subscriberName = data.name || data.email.split("@")[0];

    // Send welcome email to subscriber
    const welcomeEmail = await sendEmail({
      to: data.email,
      subject: "Welcome to Tiqbooks Newsletter",
      html: newsletterWelcomeTemplate(subscriberName),
    });

    if (!welcomeEmail.success) {
      console.error("Failed to send welcome email:", welcomeEmail.error);
      return {
        success: false,
        error: "Failed to subscribe. Please try again.",
      };
    }

    // Save lead to database and add to Brevo newsletter list
    try {
      await saveLead({
        name: subscriberName,
        email: data.email,
        form_type: "newsletter",
      });
      await syncContactToBrevo(subscriberName, data.email, { FORM_TYPE: "newsletter" }, [BREVO_LISTS.NEWSLETTER()]);
    } catch (err) {
      console.error("Failed to save newsletter lead:", err);
    }

    return {
      success: true,
      message: "Thank you for subscribing! Check your email for a welcome message and exclusive content.",
    };
  } catch (error) {
    console.error("Newsletter signup error:", error);
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    };
  }
}
