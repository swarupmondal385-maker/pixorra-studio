/** Pixorra Partner Program: shared constants and referral-code helpers. */

export const PARTNER_WA_NUMBER = "918927840261";

/** Rewards per website plan. Content plans earn nothing. Shown in rupees only. */
export const PARTNER_REWARDS = [
  { plan: "Growth", price: 19999, reward: 6000 },
  { plan: "Growth Max", price: 29999, reward: 10000 },
] as const;

export const MAX_REWARD = Math.max(...PARTNER_REWARDS.map((r) => r.reward));

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const REF_KEY = "pixorra-ref";
const REF_DAYS = 90;
const REF_PATTERN = /^P-[A-Z]{1,10}-\d{3,5}$/;

export function normaliseRef(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const code = raw.trim().toUpperCase();
  return REF_PATTERN.test(code) ? code : null;
}

/** Save ?ref=P-NAME-001 from the address bar for 90 days (first code wins). */
export function captureRefFromUrl() {
  try {
    const code = normaliseRef(new URLSearchParams(window.location.search).get("ref"));
    if (!code) return;
    const existing = readRef();
    if (existing) return;
    localStorage.setItem(REF_KEY, JSON.stringify({ code, at: Date.now() }));
  } catch {
    /* storage blocked: ignore */
  }
}

export function readRef(): string | null {
  try {
    const raw = localStorage.getItem(REF_KEY);
    if (!raw) return null;
    const { code, at } = JSON.parse(raw) as { code: string; at: number };
    if (Date.now() - at > REF_DAYS * 864e5) {
      localStorage.removeItem(REF_KEY);
      return null;
    }
    return normaliseRef(code);
  } catch {
    return null;
  }
}

/**
 * When a visitor came through a partner link, add "(Ref: P-NAME-001)" to the text of any
 * WhatsApp link they tap, so the studio sees who sent them. Returns a cleanup function.
 */
export function tagWhatsAppLinksWithRef() {
  const onClick = (e: MouseEvent) => {
    const code = readRef();
    if (!code) return;
    const a = (e.target as HTMLElement | null)?.closest?.("a[href*='wa.me/']") as
      | HTMLAnchorElement
      | null;
    if (!a) return;
    try {
      const url = new URL(a.href);
      const text = url.searchParams.get("text") ?? "";
      if (text.includes(code)) return;
      url.searchParams.set("text", `${text}${text ? " " : ""}(Ref: ${code})`);
      a.href = url.toString();
    } catch {
      /* leave the link as it is */
    }
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}

export const waLink = (text: string) =>
  `https://wa.me/${PARTNER_WA_NUMBER}?text=${encodeURIComponent(text)}`;

/** Name part of a partner code: first name, letters only, upper case, at most 10. */
export function codeName(name: string) {
  const first = (name.trim().split(/\s+/)[0] ?? "")
    .normalize("NFKD")
    .replace(/[^A-Za-z]/g, "")
    .toUpperCase()
    .slice(0, 10);
  return first || "PARTNER";
}

/** P-RIYA-001 style, with a running number (kept for a future database). */
export const formatPartnerCode = (name: string, n: number) =>
  `P-${codeName(name)}-${String(n).padStart(3, "0")}`;

/** The partner's code: P + first name + last 3 digits of their WhatsApp number, e.g. P-RIYA-210.
 *  Made in the browser the moment they apply, so it needs no database or sheet. */
export const partnerCodeFor = (name: string, phone: string) =>
  `P-${codeName(name)}-${phone.replace(/\D/g, "").slice(-3).padStart(3, "0")}`;

export const partnerLink = (code: string) => `https://pixorra.studio/?ref=${code}`;

/** WhatsApp message from labelled lines, skipping empty values. *Bold* is WhatsApp markup. */
export function waMessage(title: string, rows: [string, string | undefined][]) {
  const lines = rows.filter(([, v]) => v && v.trim()).map(([k, v]) => `*${k}:* ${v!.trim()}`);
  return [title, "", ...lines].join("\n");
}

const LAST_CODE_KEY = "pixorra-partner-code";
export function rememberMyCode(code: string) {
  try {
    localStorage.setItem(LAST_CODE_KEY, code);
  } catch {
    /* ignore */
  }
}
export function myCode(): string {
  try {
    return localStorage.getItem(LAST_CODE_KEY) ?? "";
  } catch {
    return "";
  }
}
