import type { ReactNode } from "react";

export type BizType = "cafe" | "clinic" | "gym" | "salon" | "coaching" | "shop";
export type Biz = { type: BizType; bill: number; daily: number };

export const BIZ: Record<
  BizType,
  {
    label: string;
    emoji: string;
    bill: number;
    billLabel: string;
    place: string;
    rivals: string[];
    msgs: string[];
  }
> = {
  cafe: {
    label: "Café / restaurant",
    emoji: "☕",
    bill: 700,
    billLabel: "Average bill per table",
    place: "café",
    rivals: ["Brew & Co.", "Chai Adda", "Kafe 99", "Bean There"],
    msgs: ["Table for 4 at 8?", "Do you deliver to Salt Lake?", "Veg thali price?", "Open on Sunday?", "Birthday booking for 12?", "Menu please 🙏"],
  },
  clinic: {
    label: "Clinic / doctor",
    emoji: "🩺",
    bill: 800,
    billLabel: "Average fee per visit",
    place: "clinic",
    rivals: ["CarePlus Clinic", "Dr. Basu's Clinic", "HealWell", "Sunrise Clinic"],
    msgs: ["Is doctor available today?", "Appointment at 6 pm?", "Consultation fee?", "Do you take walk-ins?", "Open on Sunday?", "Can I book for my mother?"],
  },
  gym: {
    label: "Gym / fitness",
    emoji: "🏋️",
    bill: 2000,
    billLabel: "Monthly fee per member",
    place: "gym",
    rivals: ["Iron Den", "FitZone", "Muscle Hub", "Flex Studio"],
    msgs: ["Monthly fee?", "Free trial day?", "Ladies batch timing?", "Personal trainer price?", "Open at 5 am?", "Couple offer?"],
  },
  salon: {
    label: "Salon / spa",
    emoji: "💇",
    bill: 900,
    billLabel: "Average bill per visit",
    place: "salon",
    rivals: ["Glam Studio", "Style Street", "Mirror Mirror", "Shear Bliss"],
    msgs: ["Haircut price?", "Slot at 5 today?", "Bridal package?", "Facial offer?", "Open on Monday?", "Keratin cost?"],
  },
  coaching: {
    label: "Coaching / tuition",
    emoji: "📚",
    bill: 3000,
    billLabel: "Monthly fee per student",
    place: "coaching centre",
    rivals: ["Bright Minds", "Topper's Point", "Success Classes", "Gurukul Plus"],
    msgs: ["Fees for class 12?", "Demo class?", "Batch timing?", "Online option?", "Admission open?", "Weekend batch?"],
  },
  shop: {
    label: "Shop / retail",
    emoji: "🛍️",
    bill: 600,
    billLabel: "Average bill per customer",
    place: "shop",
    rivals: ["Sharma Store", "Daily Needs", "Bazaar 24", "Kumar & Sons"],
    msgs: ["Is this in stock?", "Home delivery?", "Price for 2 pieces?", "Open till 10?", "Do you take UPI?", "Send photos please"],
  },
};

export type GameResult = {
  /** 0 to 100 */
  score: number;
  lose: string;
  fix: string;
  summary: string;
  /** rough rupees a month, only from the reply game */
  leak?: number;
};

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export function Slider({
  label,
  value,
  set,
  min,
  max,
  step,
  fmt,
}: {
  label: string;
  value: number;
  set: (n: number) => void;
  min: number;
  max: number;
  step: number;
  fmt: (n: number) => string;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-ink/70">{label}</span>
        <span className="font-display text-lg font-bold tabular-nums">{fmt(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        className="pg-range mt-2 w-full"
      />
    </label>
  );
}

/** The end-of-game card: score, the honest takeaway, and what Pixorra does about it. */
export function Verdict({
  score,
  title,
  children,
  fix,
  onReplay,
}: {
  score: number;
  title: string;
  children?: ReactNode;
  fix: string;
  onReplay: () => void;
}) {
  const tone = score >= 70 ? "bg-[#d9fdd3]" : score >= 40 ? "bg-[#fffbe0]" : "bg-[#ffe3f0]";
  return (
    <div className="pg-card-in grid gap-5 md:grid-cols-[auto_1fr] md:items-start">
      <div className={`grid h-28 w-28 shrink-0 place-items-center rounded-[1.5rem] border-2 border-ink ${tone} shadow-pixel`}>
        <div className="text-center">
          <div className="font-display text-4xl font-bold leading-none tabular-nums">{score}</div>
          <div className="mt-1 font-mono text-[10px] font-semibold text-ink/55">out of 100</div>
        </div>
      </div>
      <div>
        <p className="font-display text-2xl font-bold leading-tight">{title}</p>
        {children && <div className="mt-2 text-[15px] leading-relaxed text-ink/70">{children}</div>}
        <div className="mt-4 rounded-xl border-2 border-dashed border-ink/25 bg-cream px-4 py-3 text-sm">
          <span className="font-bold">Pixorra fixes this: </span>
          <span className="text-ink/70">{fix}</span>
        </div>
        <button
          type="button"
          onClick={onReplay}
          className="mt-3 text-sm font-semibold text-ink/50 underline underline-offset-2 hover:text-ink"
        >
          Play again
        </button>
      </div>
    </div>
  );
}

export function ChoiceButtons({
  options,
  onPick,
}: {
  options: { label: string; value: number }[];
  onPick: (v: number) => void;
}) {
  return (
    <div className="mt-4 flex flex-wrap gap-2.5">
      {options.map((o) => (
        <button
          key={o.label}
          type="button"
          onClick={() => onPick(o.value)}
          className="btn-lift rounded-full border-2 border-ink bg-white px-5 py-2.5 text-sm font-bold shadow-pixel"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
