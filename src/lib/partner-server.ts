import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { codeName } from "./partner";

/**
 * Partner forms go to a Google Apps Script web app on the "Pixorra Partners" sheet
 * (see docs/partner-program.md). The script gives each new partner the next running
 * number (P-RIYA-001, P-AMIT-002, ...) and writes the row. Set PARTNER_SHEET_WEBHOOK_URL
 * and PARTNER_SHEET_SECRET in Vercel. Without them the form still works: the code gets a
 * provisional number and the WhatsApp message carries everything.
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
    .regex(/^P-[A-Z]{1,10}-\d{3,5}$/, "Partner codes look like P-RIYA-001"),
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

type Result = { ok: true; saved: boolean; code?: string };

/** Provisional number when the sheet isn't reachable: last 3 digits of the phone. */
const provisionalCode = (name: string, phoneNo: string) =>
  `P-${codeName(name)}-${phoneNo.replace(/\D/g, "").slice(-3)}`;

export const submitPartnerForm = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => formSchema.parse(data))
  .handler(async ({ data }): Promise<Result> => {
    const url = process.env.PARTNER_SHEET_WEBHOOK_URL;
    const { website: _honeypot, ...row } = data;
    const payload = { ...row, codeName: data.kind === "application" ? codeName(data.name) : "", submittedAt: new Date().toISOString() };
    const fallback = data.kind === "application" ? provisionalCode(data.name, data.whatsapp) : undefined;

    if (!url) {
      console.log("[partner-form] no sheet webhook set", payload.kind);
      return { ok: true, saved: false, code: fallback };
    }
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, secret: process.env.PARTNER_SHEET_SECRET ?? "" }),
        redirect: "follow",
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string };
      const code = typeof out.code === "string" && /^P-[A-Z]{1,10}-\d{3,5}$/.test(out.code) ? out.code : fallback;
      return { ok: true, saved: !!out.ok, code };
    } catch (err) {
      console.error("[partner-form] sheet webhook failed", err);
      return { ok: true, saved: false, code: fallback };
    }
  });
