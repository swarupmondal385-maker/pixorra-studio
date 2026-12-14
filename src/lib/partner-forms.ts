import { z } from "zod";

/**
 * Checks for the two partner forms. Nothing is stored on a server: on Apply the browser
 * makes the partner's code (P + first name + last 3 digits of their number) and the
 * form's details go to Pixorra as a ready WhatsApp message.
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
    .regex(/^P-[A-Z]{1,10}-\d{3,5}$/, "Partner codes look like P-RIYA-210"),
  businessName: z.string().trim().min(2).max(120),
  ownerName: z.string().trim().min(2).max(80),
  ownerPhone: phone,
  city: z.string().trim().min(2).max(80),
  businessType: z.string().trim().min(2).max(40),
  need: z.string().trim().max(60).optional().default(""),
  ownerKnows: z.literal(true),
  website: z.string().max(0).optional().default(""),
});
