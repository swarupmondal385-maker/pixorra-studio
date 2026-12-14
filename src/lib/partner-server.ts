import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Partner forms are forwarded to a Google Apps Script web app that writes them into the
 * "Pixorra Partners" Google Sheet (see docs/partner-program.md). Set PARTNER_SHEET_WEBHOOK_URL
 * in Vercel. Without it the form still succeeds and the visitor is offered WhatsApp.
 */

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ""))
  .pipe(z.string().regex(/^(\+91)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"));

export const partnerApplicationSchema = z.object({
  kind: z.literal("application"),
  name: z.string().trim().min(2).max(80),
  whatsapp: phone,
  email: z.string().trim().email().max(120),
  city: z.string().trim().min(2).max(60),
  role: z.enum(["Student", "Working", "Business owner", "Freelancer", "Other"]),
  college: z.string().trim().max(120).optional().default(""),
  businessTypes: z.array(z.string().max(40)).min(1).max(10),
  social: z.string().trim().max(160).optional().default(""),
  video: z.string().trim().max(300).optional().default(""),
  is18: z.literal(true),
  agree: z.literal(true),
  website: z.string().max(0).optional().default(""), // honeypot, must stay empty
});

export const referralSchema = z.object({
  kind: z.literal("referral"),
  partnerCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^PX-[A-Z0-9]{2,16}$/, "Partner codes look like PX-RIYA21"),
  businessName: z.string().trim().min(2).max(120),
  ownerName: z.string().trim().min(2).max(80),
  ownerPhone: phone,
  city: z.string().trim().min(2).max(80),
  businessType: z.string().trim().min(2).max(40),
  need: z.string().trim().max(60).optional().default(""),
  ownerKnows: z.literal(true),
  website: z.string().max(0).optional().default(""),
});

const formSchema = z.discriminatedUnion("kind", [partnerApplicationSchema, referralSchema]);
export type PartnerFormInput = z.input<typeof formSchema>;

export const submitPartnerForm = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => formSchema.parse(data))
  .handler(async ({ data }) => {
    const url = process.env.PARTNER_SHEET_WEBHOOK_URL;
    const { website: _honeypot, ...row } = data;
    const payload = { ...row, submittedAt: new Date().toISOString() };
    if (!url) {
      console.log("[partner-form] no sheet webhook set", payload.kind);
      return { ok: true as const, saved: false };
    }
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, secret: process.env.PARTNER_SHEET_SECRET ?? "" }),
        redirect: "follow",
      });
      return { ok: true as const, saved: res.ok };
    } catch (err) {
      console.error("[partner-form] sheet webhook failed", err);
      return { ok: true as const, saved: false };
    }
  });
