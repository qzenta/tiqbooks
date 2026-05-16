export async function verifyRecaptcha(token: string): Promise<boolean> {
  if (!token) {
    console.error("No reCAPTCHA token provided");
    return false;
  }

  try {
    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
    });

    const data = await response.json();

    // For v3, check score (0.0 = bot, 1.0 = human)
    // We accept scores above 0.5
    if (data.success && data.score && data.score > 0.5) {
      return true;
    }

    console.error("reCAPTCHA verification failed:", {
      success: data.success,
      score: data.score,
      action: data.action,
    });
    return false;
  } catch (error) {
    console.error("reCAPTCHA verification error:", error);
    return false;
  }
}
