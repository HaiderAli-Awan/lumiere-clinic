"use server";

import { bookingSchema, contactSchema } from "@/lib/schemas";

export type ActionResult = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

/**
 * Booking form server action.
 * In production, integrate with your CRM, email, or calendar system (e.g. Calendly, HubSpot, Resend, SendGrid).
 */
export async function submitBooking(formData: unknown): Promise<ActionResult> {
  const parsed = bookingSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please review the form for errors.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  // Simulate latency
  await new Promise((r) => setTimeout(r, 900));

  // Production:
  // - Send to your CRM (HubSpot, Salesforce)
  // - Send confirmation email via Resend / SendGrid
  // - Create a calendar event
  // - Slack notification to concierge
  console.log("[booking] new submission:", parsed.data);

  return {
    success: true,
    message:
      "Thank you. Our concierge will be in touch within one business day to confirm your appointment.",
  };
}

/**
 * Contact form server action.
 */
export async function submitContact(formData: unknown): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please review the form for errors.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  await new Promise((r) => setTimeout(r, 800));

  console.log("[contact] new message:", parsed.data);

  return {
    success: true,
    message: "Thank you for reaching out. We typically reply within 24 hours.",
  };
}
