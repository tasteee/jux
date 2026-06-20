import { v } from "convex/values";
import {
  mutation,
  internalAction,
  internalMutation,
} from "./_generated/server";
import { internal } from "./_generated/api";

// Where booking enquiries are delivered.
const TO_EMAIL = "shanecolcleasure@gmail.com";

// Convex actions run with env vars on `process.env`, but the app's tsconfig
// (which type-checks this file via the generated api) has no node types, so we
// read through `globalThis` to stay type-safe under both configs.
const env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process?.env ?? {};

// Public endpoint called by the marketing site's booking form. Persists the
// enquiry and schedules an email notification. Phone is required; everything
// else is optional.
export const submit = mutation({
  args: {
    name: v.string(),
    email: v.optional(v.string()),
    phone: v.string(),
    message: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const name = args.name.trim();
    const phone = args.phone.trim();
    const email = args.email?.trim() || undefined;
    const message = args.message?.trim() || undefined;

    if (!name) throw new Error("Name is required");
    if (!phone) throw new Error("Phone number is required");

    const id = await ctx.db.insert("bookingRequests", {
      name,
      email,
      phone,
      message,
      emailStatus: "pending",
    });

    await ctx.scheduler.runAfter(0, internal.bookings.sendNotification, {
      id,
      name,
      email,
      phone,
      message,
    });

    return { ok: true };
  },
});

// Records the outcome of the email send so failures are visible in the data.
export const markEmailStatus = internalMutation({
  args: {
    id: v.id("bookingRequests"),
    status: v.union(v.literal("sent"), v.literal("failed")),
  },
  handler: async (ctx, { id, status }) => {
    await ctx.db.patch(id, { emailStatus: status });
  },
});

// Sends the booking enquiry as an email via Resend. Requires the
// RESEND_API_KEY env var to be set on the Convex deployment. The sender
// defaults to Resend's shared test address; set BOOKING_FROM_EMAIL to a
// verified domain address for production deliverability.
export const sendNotification = internalAction({
  args: {
    id: v.id("bookingRequests"),
    name: v.string(),
    email: v.optional(v.string()),
    phone: v.string(),
    message: v.optional(v.string()),
  },
  handler: async (ctx, { id, name, email, phone, message }) => {
    const apiKey = env.RESEND_API_KEY;
    if (!apiKey) {
      console.error(
        "RESEND_API_KEY is not set; booking email was not sent. Enquiry saved with id " +
          id,
      );
      await ctx.runMutation(internal.bookings.markEmailStatus, {
        id,
        status: "failed",
      });
      return;
    }

    const from = env.BOOKING_FROM_EMAIL ?? "Bookings <onboarding@resend.dev>";

    const lines = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : "Email: (not provided)",
      "",
      "Message:",
      message ? message : "(none)",
    ];
    const text = lines.join("\n");
    const html = `
      <div style="font-family: system-ui, sans-serif; font-size: 15px; line-height: 1.6;">
        <h2 style="margin:0 0 16px;">New booking enquiry</h2>
        <p style="margin:0 0 4px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:0 0 4px;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p style="margin:0 0 4px;"><strong>Email:</strong> ${
          email ? escapeHtml(email) : "(not provided)"
        }</p>
        ${
          message
            ? `<p style="margin:16px 0 4px;"><strong>Message:</strong></p><p style="margin:0; white-space:pre-wrap;">${escapeHtml(
                message,
              )}</p>`
            : ""
        }
      </div>
    `;

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: TO_EMAIL,
          reply_to: email,
          subject: `New booking enquiry from ${name}`,
          text,
          html,
        }),
      });

      if (!res.ok) {
        const body = await res.text();
        throw new Error(`Resend responded ${res.status}: ${body}`);
      }

      await ctx.runMutation(internal.bookings.markEmailStatus, {
        id,
        status: "sent",
      });
    } catch (err) {
      console.error("Failed to send booking email:", err);
      await ctx.runMutation(internal.bookings.markEmailStatus, {
        id,
        status: "failed",
      });
    }
  },
});

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
