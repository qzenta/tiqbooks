export interface EmailParams {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailParams) {
  try {
    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) throw new Error("BREVO_API_KEY is not set");

    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: "TiqBooks", email: "info@tiqbooks.com" },
        to: [{ email: to }],
        subject,
        htmlContent: html,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Brevo API error [${res.status}]: ${text}`);
    }

    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    console.error("Email send failed:", error);
    return { success: false, error };
  }
}


// Email Templates
export function contactFormTemplate(
  name: string,
  email: string,
  subject: string,
  message: string
) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0f172a;">New Contact Form Submission</h2>

      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${message}</p>
      </div>

      <p style="color: #6b7280; font-size: 12px;">
        This message was sent from your Tiqbooks website contact form.
      </p>
    </div>
  `;
}

export function quoteRequestTemplate(
  name: string,
  email: string,
  company: string,
  services: string[],
  budget: string,
  timeline: string
) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0f172a;">New Quote Request</h2>

      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Services Requested:</strong></p>
        <ul>
          ${services.map((s) => `<li>${s}</li>`).join("")}
        </ul>
        <p><strong>Budget Range:</strong> ${budget}</p>
        <p><strong>Timeline:</strong> ${timeline}</p>
      </div>

      <p style="color: #6b7280; font-size: 12px;">
        This quote request was submitted from your Tiqbooks website.
      </p>
    </div>
  `;
}

export function contactConfirmationTemplate(name: string) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #16a34a;">Thank You for Contacting Us</h2>

      <p>Hi ${name},</p>

      <p>We've received your message and appreciate you reaching out to Tiqbooks. Our team will review your inquiry and get back to you as soon as possible.</p>

      <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 16px; margin: 20px 0;">
        <p><strong>What happens next?</strong></p>
        <ul>
          <li>Our team will review your message</li>
          <li>We'll reach out within 24 business hours</li>
          <li>We'll discuss your accounting needs and provide recommendations</li>
        </ul>
      </div>

      <p>If you have any urgent questions, feel free to call us at <strong>+233 XX XXX XXXX</strong></p>

      <p>Best regards,<br/>The Tiqbooks Team</p>

      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
      <p style="color: #6b7280; font-size: 12px;">
        © 2026 Tiqbooks. All rights reserved.
      </p>
    </div>
  `;
}

export function quoteConfirmationTemplate(name: string) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #16a34a;">Quote Request Received</h2>

      <p>Hi ${name},</p>

      <p>Thank you for requesting a quote from Tiqbooks. We've received your request and our team will prepare a customized quote based on your requirements.</p>

      <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 16px; margin: 20px 0;">
        <p><strong>Next Steps:</strong></p>
        <ul>
          <li>Our accounting team will review your requirements</li>
          <li>We'll prepare a detailed, customized quote</li>
          <li>You'll receive your quote within 24-48 hours</li>
          <li>We're happy to discuss the proposal and answer any questions</li>
        </ul>
      </div>

      <p>If you need to provide additional information or have questions, please reply to this email or contact us at <strong>info@tiqbooks.com</strong></p>

      <p>Best regards,<br/>The Tiqbooks Team</p>

      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
      <p style="color: #6b7280; font-size: 12px;">
        © 2026 Tiqbooks. All rights reserved.
      </p>
    </div>
  `;
}

export function newsletterWelcomeTemplate(name: string) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #16a34a;">Welcome to Tiqbooks Newsletter</h2>

      <p>Hi ${name},</p>

      <p>Thanks for subscribing to the Tiqbooks newsletter! You're now part of our community of Ghanaian business owners and accountants.</p>

      <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 16px; margin: 20px 0;">
        <p><strong>What You'll Receive:</strong></p>
        <ul>
          <li>Weekly tax and compliance tips</li>
          <li>Updates on Ghana tax changes</li>
          <li>Best practices for SME accounting</li>
          <li>Exclusive insights and resources</li>
          <li>Special offers for subscribers</li>
        </ul>
      </div>

      <p>Our next newsletter goes out this week with timely insights for your business.</p>

      <p>Best regards,<br/>The Tiqbooks Team</p>

      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
      <p style="color: #6b7280; font-size: 12px;">
        © 2026 Tiqbooks. All rights reserved.
      </p>
    </div>
  `;
}

export function quoteFollowupTemplate(name: string, company: string) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0f766e;">Following Up on Your Quote Request</h2>

      <p>Hi ${name},</p>

      <p>We hope you received our initial confirmation email about your quote request for ${company}. Our accounting team has been working on preparing a detailed, customized proposal based on your requirements.</p>

      <div style="background: #f0fdfa; border-left: 4px solid #0f766e; padding: 16px; margin: 20px 0;">
        <p><strong>Your Quote Status:</strong></p>
        <ul>
          <li>✓ We've reviewed your service requirements</li>
          <li>✓ Our team is finalizing pricing</li>
          <li>→ We're preparing detailed deliverables</li>
          <li>→ Your quote will be ready very soon</li>
        </ul>
      </div>

      <p>We want to ensure we provide you with the best possible solution tailored to your business needs. If you have any questions or would like to discuss your requirements further, we'd be happy to schedule a brief call.</p>

      <div style="text-align: center; margin: 30px 0;">
        <a href="mailto:info@tiqbooks.com?subject=Re:%20Quote%20for%20${company}" style="display: inline-block; background: #0f766e; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: 600;">Discuss Your Quote</a>
      </div>

      <p>We appreciate your interest in Tiqbooks and look forward to working with you.</p>

      <p>Best regards,<br/>The Tiqbooks Team</p>

      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
      <p style="color: #6b7280; font-size: 12px;">
        © 2026 Tiqbooks. All rights reserved.
      </p>
    </div>
  `;
}

export function weeklyDigestTemplate(
  name: string,
  blogPosts: Array<{ title: string; slug: string; excerpt: string }>,
  tipOfWeek: string
) {
  const blogPostsHtml = blogPosts
    .map(
      (post) => `
    <div style="background: #f9fafb; padding: 16px; border-radius: 6px; margin-bottom: 12px;">
      <h4 style="margin: 0 0 8px 0; color: #1a1a1a;">
        <a href="https://tiqbooks.com/resources/${post.slug}" style="color: #0f766e; text-decoration: none; font-weight: 600;">
          ${post.title}
        </a>
      </h4>
      <p style="margin: 0; color: #666; font-size: 14px;">${post.excerpt}</p>
    </div>
  `
    )
    .join("");

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0f766e;">Tiqbooks Weekly Digest</h2>

      <p>Hi ${name},</p>

      <p>Here's this week's curated insights to help you stay on top of your accounting and tax obligations in Ghana.</p>

      <div style="background: #f0fdfa; border-left: 4px solid #0f766e; padding: 16px; margin: 20px 0; border-radius: 4px;">
        <h3 style="margin-top: 0; color: #0f766e;">💡 Tip of the Week</h3>
        <p style="margin: 0; line-height: 1.6;">${tipOfWeek}</p>
      </div>

      <h3 style="color: #1a1a1a; margin-top: 30px; margin-bottom: 16px;">📚 Featured Articles</h3>
      ${blogPostsHtml}

      <div style="text-align: center; margin: 30px 0;">
        <a href="https://tiqbooks.com/resources" style="display: inline-block; background: #0f766e; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: 600;">Read More Articles</a>
      </div>

      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">

      <p style="color: #666; font-size: 13px;">
        <a href="https://tiqbooks.com/api/unsubscribe?email=${encodeURIComponent(name)}" style="color: #0f766e; text-decoration: none;">Unsubscribe from newsletter</a>
      </p>

      <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">
        © 2026 Tiqbooks. All rights reserved.
      </p>
    </div>
  `;
}

export function leadMagnetDownloadTemplate(
  name: string,
  magnetTitle: string,
  pdfUrl?: string,
  excelUrl?: string
) {
  const downloadButtons = `
    <div style="display: flex; gap: 12px; margin: 20px 0;">
      ${pdfUrl ? `
        <a href="${pdfUrl}" style="display: inline-block; background: #dc2626; color: white; padding: 10px 16px; text-decoration: none; border-radius: 4px; font-weight: 600; font-size: 14px;">📄 Download PDF</a>
      ` : ''}
      ${excelUrl ? `
        <a href="${excelUrl}" style="display: inline-block; background: #16a34a; color: white; padding: 10px 16px; text-decoration: none; border-radius: 4px; font-weight: 600; font-size: 14px;">📊 Download Excel</a>
      ` : ''}
    </div>
  `;

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0f766e;">Your Resource Download is Ready</h2>

      <p>Hi ${name},</p>

      <p>Thank you for downloading <strong>${magnetTitle}</strong> from Tiqbooks! Your resource is ready to use.</p>

      <div style="background: #f0fdfa; border-left: 4px solid #0f766e; padding: 16px; margin: 20px 0; border-radius: 4px;">
        <h3 style="margin-top: 0; color: #0f766e;">📥 Download Your Resource</h3>
        ${downloadButtons}
      </div>

      <div style="background: #f9fafb; padding: 16px; border-radius: 6px; margin: 20px 0;">
        <h4 style="margin-top: 0; color: #1a1a1a;">How to Use This Resource</h4>
        <ul style="margin: 0;">
          <li>Open the file on your computer or mobile device</li>
          <li>Follow the step-by-step instructions included</li>
          <li>Customize the templates for your business</li>
          <li>Save your completed work for future reference</li>
        </ul>
      </div>

      <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 16px; margin: 20px 0; border-radius: 4px;">
        <h4 style="margin-top: 0; color: #16a34a;">What's Next?</h4>
        <p style="margin: 0 0 10px 0;">Explore more resources and expert guides to help with your accounting:</p>
        <a href="https://tiqbooks.com/lead-magnets" style="display: inline-block; background: #16a34a; color: white; padding: 10px 16px; text-decoration: none; border-radius: 4px; font-weight: 600; font-size: 14px;">Browse All Resources</a>
      </div>

      <p>Questions about this resource? <a href="mailto:info@tiqbooks.com" style="color: #0f766e; text-decoration: none; font-weight: 600;">Contact our team</a></p>

      <p>Best regards,<br/>The Tiqbooks Team</p>

      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
      <p style="color: #6b7280; font-size: 12px;">
        © 2026 Tiqbooks. All rights reserved.
      </p>
    </div>
  `;
}

export function courseEmailTemplate(
  name: string,
  courseName: string,
  emailSubject: string,
  emailContent: string,
  courseSlug: string,
  emailSequence: number,
  totalEmails: number
) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: #0f766e; color: white; padding: 20px; text-align: center; border-radius: 4px 4px 0 0;">
        <h2 style="margin: 0; font-size: 24px;">${courseName}</h2>
        <p style="margin: 8px 0 0 0; font-size: 14px;">Email ${emailSequence} of ${totalEmails}</p>
      </div>

      <p style="padding: 20px 20px 0 20px; margin: 0;">Hi ${name},</p>

      <div style="padding: 0 20px 20px 20px;">
        ${emailContent}
      </div>

      <div style="background: #f0fdfa; border-top: 2px solid #0f766e; padding: 16px 20px; margin: 20px 0 0 0;">
        <p style="margin-top: 0;">
          <strong>Course Progress:</strong> ${emailSequence}/${totalEmails} emails completed
        </p>
        <div style="background: white; height: 8px; border-radius: 4px; overflow: hidden; margin: 8px 0;">
          <div style="background: #0f766e; height: 100%; width: ${(emailSequence / totalEmails) * 100}%;"></div>
        </div>
      </div>

      <div style="text-align: center; padding: 20px;">
        <a href="https://tiqbooks.com/courses/${courseSlug}" style="display: inline-block; background: #0f766e; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: 600;">View Full Course</a>
      </div>

      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px;">

      <p style="padding: 0 20px; color: #6b7280; font-size: 12px; margin: 0 0 20px 0;">
        © 2026 Tiqbooks. All rights reserved. |
        <a href="https://tiqbooks.com/unsubscribe?email=${encodeURIComponent(name)}" style="color: #0f766e; text-decoration: none;">Unsubscribe from this course</a>
      </p>
    </div>
  `;
}
