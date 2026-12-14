import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Check,
  ChevronDown,
  Copy,
  Share2,
  GraduationCap,
  IndianRupee,
  Loader2,
  MessageCircle,
  PartyPopper,
  Send,
  Store,
  Users,
  Video,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { SiteShell } from "@/components/site/SiteShell";
import { FooterKree8 } from "@/components/site/FooterKree8";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { MarkerHighlight } from "@/components/site/MarkerHighlight";
import {
  MAX_REWARD,
  PARTNER_REWARDS,
  inr,
  myCode,
  partnerCodeFor,
  partnerLink,
  rememberMyCode,
  waLink,
  waMessage,
} from "@/lib/partner";
import { partnerApplicationSchema, referralSchema } from "@/lib/partner-forms";

const TITLE = "Pixorra Partners | Make the introduction, we do the rest";
const DESC =
  `Know a business that deserves to be found? Introduce it to Pixorra Studio. If it becomes a client, we say thank you with a referral fee of up to ${inr(MAX_REWARD)}.`;

export const Route = createFileRoute("/partner")({
  component: PartnerPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "https://pixorrastudio.com/partner" },
      { property: "og:image", content: "https://pixorrastudio.com/pixorra-mark.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://pixorrastudio.com/partner" }],
  }),
});

/* ───────────────────────── content ───────────────────────── */

const WHO = [
  {
    icon: GraduationCap,
    title: "College students",
    text: "Your uncle's shop, your friend's café, your gym trainer. The network is already in your phone.",
    tint: "bg-[#ffe3f1]",
  },
  {
    icon: Briefcase,
    title: "Freelancers & designers",
    text: "Clients ask for a website you don't build. Hand them to a team you can vouch for.",
    tint: "bg-[#e3f6ff]",
  },
  {
    icon: Users,
    title: "CAs, tutors, agents",
    text: "You meet business owners every week. Some of them have been asking who builds websites.",
    tint: "bg-[#fff6d6]",
  },
  {
    icon: Store,
    title: "Family business circles",
    text: "Trade associations, market committees, and the family WhatsApp group that never sleeps.",
    tint: "bg-[#e6fbe9]",
  },
];

const HOW = [
  ["Join", "Fill the short form. Your partner code appears right away, and you send it to us on WhatsApp so we can say hello."],
  ["Introduce", "Mention Pixorra to a business owner, or share your personal link with them."],
  ["Record it", "Add the business under “Introduce a business”, so the introduction is noted in your name."],
  ["We take over", "We call them, build a free demo website in 48 hours and handle every conversation."],
  ["We say thanks", "If they choose a website plan, your referral fee is transferred within 7 days of their payment."],
] as const;

const RULES = [
  "A referral fee applies when the business chooses a website plan (Growth or Growth Max). Calls, demos and the monthly content plan don't carry a fee.",
  "The fee is transferred once the client has paid in full. For EMI clients, half after the down payment and half after the sixth instalment.",
  "The first partner to record a business is credited with it for 90 days.",
  "The business must be new to Pixorra: not a current client, and not contacted by us in the last 60 days.",
  "Your own business doesn't count. A family member's business does.",
  "If a client is refunded, the fee for that introduction falls away too.",
  "Partners introduce; Pixorra advises. Please don't quote prices, promise discounts or present yourself as Pixorra staff.",
  "You must be 18 or older, and the fee is sent to a bank or UPI account in your own name.",
];

const FAQS: [string, string][] = [
  ["Do I need to sell anything?", "No. You make the introduction; our team handles the conversation from there. Nobody has to be convinced."],
  ["Is this one of those schemes?", "No. There is nothing to buy, no team to build and no target to hit. It's a plain referral fee, the same way many agencies and professionals thank people who send good work their way."],
  ["Is there a joining fee?", "None, now or later."],
  ["When is the fee transferred?", "Within 7 days of the client's full payment."],
  ["Can I refer businesses outside Kolkata?", "Yes, anywhere in India. We work with businesses online too."],
  ["What if two people introduce the same business?", "The first partner to record it in the form is credited."],
  ["Do I pay tax on this?", "It counts as your income. If your fees add up over the year, we may ask for your PAN to keep our records and any TDS rules in order."],
  ["How many businesses can I introduce?", "As many as are a genuine fit. One warm introduction beats ten cold ones."],
];

const BUSINESS_TYPES = [
  "Shops & retail",
  "Cafés & restaurants",
  "Clinics & doctors",
  "Gyms & fitness",
  "Salons & spas",
  "Coaching & tutors",
  "CA & law firms",
  "Real estate",
  "Other",
];
const ROLES = ["Student", "Working", "Business owner", "Freelancer", "Other"] as const;
const NEEDS = ["A website", "More customers", "Social media", "Not sure yet"];

/* ───────────────────────── page ───────────────────────── */

function PartnerPage() {
  useReveal();
  return (
    <SiteShell>
      <main className="relative text-ink">
        <Hero />
        <Who />
        <How />
        <Earn />
        <Kit />
        <Rules />
        <Faq />
        <Forms />
        <FooterKree8 />
        <FloatingWhatsApp />
      </main>
    </SiteShell>
  );
}

const Kicker = ({ children }: { children: ReactNode }) => (
  <p className="reveal font-pixel text-[9px] leading-relaxed tracking-wider text-ink/50 sm:text-[10px]">
    {children}
  </p>
);

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="reveal mt-4 font-display text-[2rem] font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
    {children}
  </h2>
);

function Hero() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-10 sm:pt-14 md:grid-cols-[1.3fr_1fr] md:items-center md:px-10 md:pb-24 md:pt-20">
        <div>
          <Kicker>PIXORRA PARTNERS</Kicker>
          <h1 className="reveal mt-5 font-display text-[2.4rem] font-bold leading-[1.04] tracking-[-0.035em] text-ink sm:text-6xl md:text-[4.1rem]">
            Know a business that deserves to be <MarkerHighlight>found</MarkerHighlight>? Introduce
            us.
          </h1>
          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-ink/65 md:text-xl">
            Every city has a great café with a forgettable website. Point us to one. We handle the
            call, the free demo and the build. If they become a client, we thank you with a referral
            fee of up to {inr(MAX_REWARD)}.
          </p>
          <p className="reveal mt-2 font-hand text-[1.7rem] leading-tight text-ink/80">
            Aap bas milwaiye, baaki hum sambhaal lenge.
          </p>
          <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#apply"
              className="btn-lift inline-flex h-13 min-h-12 items-center justify-center gap-2 rounded-full border-2 border-ink bg-yellow-cta px-7 text-base font-bold text-ink shadow-pixel"
            >
              Join as a partner <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#refer"
              className="btn-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-ink bg-white px-6 font-bold text-ink shadow-pixel"
            >
              Introduce a business
            </a>
          </div>
          <ul className="reveal mt-7 flex flex-wrap gap-2">
            {["Free to join", "No selling, no targets", "Fixed, transparent fees"].map((b) => (
              <li
                key={b}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1 text-sm font-semibold text-ink/70"
              >
                <Check className="h-3.5 w-3.5 text-pixel-green" strokeWidth={3} /> {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal relative mx-auto mt-16 w-full max-w-sm md:mt-0">
          <img
            src="/mascot/pixor-peace-grey-hoodie.webp"
            alt=""
            aria-hidden
            loading="lazy"
            className="pointer-events-none absolute -top-[6.6rem] right-16 z-10 w-24 drop-shadow-[3px_3px_0_rgba(17,17,17,0.85)]"
          />
          <div className="relative rounded-[2rem] border-2 border-ink bg-cream p-6 pt-7 shadow-pixel">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">
                Referral fee
              </span>
              <span className="rounded-full bg-pixel-green/20 px-2 py-0.5 text-[11px] font-bold text-ink/70">
                Per client
              </span>
            </div>
            <ul className="mt-5 space-y-3">
              {PARTNER_REWARDS.map((r) => (
                <li
                  key={r.plan}
                  className="flex items-center justify-between rounded-2xl border-2 border-ink bg-white px-4 py-3"
                >
                  <span className="text-sm font-semibold text-ink/70">{r.plan} client</span>
                  <span className="font-display text-xl font-bold text-ink">+{inr(r.reward)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-semibold text-ink/45">
              Transferred within 7 days of the client's full payment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Who() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Kicker>WHO IT'S FOR</Kicker>
        <H2>For people whose phone has a few business owners in it.</H2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHO.map(({ icon: Icon, title, text, tint }) => (
            <div
              key={title}
              className={`reveal rounded-[1.5rem] border-2 border-ink ${tint} p-5 shadow-pixel`}
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl border-2 border-ink bg-white">
                <Icon className="h-5 w-5 text-ink" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function How() {
  return (
    <section id="how" className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Kicker>HOW IT WORKS</Kicker>
        <H2>Five steps. Yours take a few minutes.</H2>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {HOW.map(([title, text], i) => {
            const yours = i < 3;
            return (
              <li
                key={title}
                className={`reveal relative rounded-[1.5rem] border-2 border-ink p-5 ${
                  yours ? "bg-white shadow-pixel" : "bg-ink text-white"
                }`}
              >
                <span
                  className={`font-pixel text-[10px] ${yours ? "text-ink/45" : "text-white/60"}`}
                >
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold">{title}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed ${yours ? "text-ink/65" : "text-white/75"}`}>
                  {text}
                </p>
                <span
                  className={`mt-4 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    yours ? "bg-yellow-cta text-ink" : "bg-white/15 text-white"
                  }`}
                >
                  {yours ? "You" : "Pixorra"}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Earn() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 md:px-10">
        <Kicker>THE THANK-YOU</Kicker>
        <H2>A fixed referral fee for every website client.</H2>
        <div className="reveal mt-10 overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white shadow-pixel">
          {PARTNER_REWARDS.map((r, i) => (
            <div
              key={r.plan}
              className={`flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between ${
                i > 0 ? "border-t-2 border-ink/10" : ""
              }`}
            >
              <div>
                <div className="font-display text-xl font-bold text-ink">{r.plan} website</div>
                <div className="text-sm text-ink/55">Client pays {inr(r.price)} one-time</div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-semibold text-ink/50">Referral fee</span>
                <span className="font-display text-3xl font-bold tracking-tight text-ink">
                  {inr(r.reward)}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="reveal mt-5 text-center text-sm text-ink/55">
          Fees apply to website plans only. The monthly content plan doesn't carry a fee.
        </p>
      </div>
    </section>
  );
}

function Kit() {
  const items = [
    [BadgeCheck, "Your partner code and link", "Like P-RIYA-210: your name and the last 3 digits of your number, ready the moment you join. Anyone who opens your link is noted as your introduction."],
    [MessageCircle, "Ready WhatsApp messages", "Short, polite introductions in Hinglish and English. Copy, paste, send."],
    [Video, "The Pixorra promo video", "A 1:45 film that explains Pixorra better than any pitch could."],
  ] as const;
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Kicker>YOUR KIT</Kicker>
        <H2>Everything you need for a good introduction.</H2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map(([Icon, title, text]) => (
            <div
              key={title}
              className="reveal rounded-[1.5rem] border border-ink/10 bg-white p-6 shadow-[0_10px_40px_-18px_rgba(17,17,17,0.3)]"
            >
              <Icon className="h-6 w-6 text-pixel-pink" />
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Rules() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-10">
        <Kicker>THE FINE PRINT, IN LARGE PRINT</Kicker>
        <H2>Clear, fair and written down.</H2>
        <ol className="reveal mt-10 space-y-3">
          {RULES.map((r, i) => (
            <li
              key={r}
              className="flex gap-4 rounded-2xl border-2 border-ink/10 bg-white px-5 py-4 text-[15px] leading-relaxed text-ink/80"
            >
              <span className="font-pixel text-[10px] leading-[2.2] text-ink/40">{i + 1}</span>
              {r}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-10">
        <Kicker>QUESTIONS</Kicker>
        <H2>Good to know.</H2>
        <div className="reveal mt-10 space-y-3">
          {FAQS.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border-2 border-ink bg-white px-5 py-4 open:shadow-pixel"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[17px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── forms ───────────────────────── */

type Status = "idle" | "sending" | "done" | "error";

const inputCls =
  "mt-1.5 w-full rounded-xl border-2 border-ink/15 bg-white px-4 py-3 text-[15px] text-ink outline-none transition focus:border-ink focus:shadow-[3px_3px_0_0_#111] aria-[invalid=true]:border-[#ff4f6d]";

function Field({
  label,
  name,
  error,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block" htmlFor={name}>
      <span className="text-sm font-bold text-ink">{label}</span>
      {hint && <span className="ml-2 text-xs font-semibold text-ink/40">{hint}</span>}
      {children}
      {error && <span className="mt-1 block text-xs font-semibold text-[#e0294a]">{error}</span>}
    </label>
  );
}

function Tick({
  name,
  checked,
  onChange,
  children,
  error,
}: {
  name: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
  error?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-sm text-ink/75" htmlFor={name}>
      <input
        id={name}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 accent-[#111]"
      />
      <span>
        {children}
        {error && <span className="block text-xs font-semibold text-[#e0294a]">{error}</span>}
      </span>
    </label>
  );
}

function errorsFrom(issues: { path: (string | number)[]; message: string }[]) {
  const out: Record<string, string> = {};
  for (const i of issues) {
    const k = String(i.path[0] ?? "");
    if (!out[k]) out[k] = i.message;
  }
  return out;
}

const friendly: Record<string, string> = {
  name: "Please enter your full name",
  email: "Please enter a valid email",
  city: "Please enter your city",
  businessTypes: "Pick at least one",
  is18: "Partners must be 18 or older",
  agree: "Please agree to continue",
  businessName: "Please enter the business name",
  ownerName: "Please enter the owner's name",
  businessType: "Please choose a type",
  ownerKnows: "Please tell the owner first, so our call isn't a surprise",
};

function Forms() {
  const [tab, setTab] = useState<"apply" | "refer">("apply");
  return (
    <section id="apply" className="scroll-mt-20 bg-cream py-20 md:py-28">
      <span id="refer" className="block scroll-mt-20" />
      <div className="mx-auto max-w-3xl px-5 md:px-10">
        <Kicker>JOIN THE PROGRAM</Kicker>
        <H2>Start with one good introduction.</H2>

        <div
          role="tablist"
          className="reveal mt-8 inline-flex rounded-full border-2 border-ink bg-white p-1"
        >
          {(
            [
              ["apply", "Join as a partner"],
              ["refer", "Introduce a business"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              role="tab"
              type="button"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition sm:px-5 ${
                tab === key ? "bg-ink text-white" : "text-ink/60 hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="reveal mt-6 rounded-[1.75rem] border-2 border-ink bg-white p-5 shadow-pixel sm:p-8">
          {tab === "apply" ? <ApplyForm /> : <ReferForm />}
        </div>
      </div>
    </section>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          /* clipboard blocked */
        }
      }}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:bg-yellow-cta"
    >
      {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <Copy className="h-3.5 w-3.5" />}
      {done ? "Copied" : label}
    </button>
  );
}

function useScrollIntoView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);
  return ref;
}

/** Shown after Apply: the partner's code, the one tap that sends the application, and their kit. */
function CodeReveal({ name, code, wa }: { name: string; code: string; wa: string }) {
  const ref = useScrollIntoView<HTMLDivElement>();
  const link = partnerLink(code);
  const intro = `Namaste! 🙏 Pixorra Studio local businesses ke liye website, Google aur WhatsApp setup karta hai, aur 48 ghante mein free demo dikhata hai. Ek baar zaroor dekhiye: ${link}`;
  return (
    <div ref={ref} className="py-2" role="status">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-yellow-cta shadow-pixel">
          <PartyPopper className="h-6 w-6 text-ink" />
        </span>
        <div>
          <p className="font-pixel text-[9px] tracking-wider text-ink/50">ONE LAST STEP</p>
          <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-ink">
            Welcome aboard, {name.split(" ")[0]}!
          </h3>
        </div>
      </div>

      <div className="mt-6 rounded-[1.5rem] border-2 border-ink bg-cream p-5 shadow-pixel">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">
              Your partner code
            </div>
            <div className="mt-1 font-display text-[2.1rem] font-bold leading-none tracking-wide text-ink sm:text-4xl">
              {code}
            </div>
          </div>
          <CopyButton text={code} label="Copy" />
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-ink/15 bg-white px-3 py-2">
          <span className="truncate text-sm font-semibold text-ink/70">{link.replace("https://", "")}</span>
          <CopyButton text={link} label="Copy link" />
        </div>
      </div>

      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        className="btn-lift mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-[#25D366] text-base font-bold text-ink shadow-pixel"
      >
        <MessageCircle className="h-5 w-5" /> Send my application on WhatsApp
      </a>
      <p className="mt-2 text-center text-xs text-ink/50">
        Your details and code are already typed in. Just press send, and we'll confirm within a day.
      </p>

      <div className="mt-7 border-t-2 border-dashed border-ink/10 pt-5">
        <p className="text-sm font-bold text-ink">Then start sharing</p>
        <p className="mt-1 text-sm text-ink/60">
          Send business owners this ready message with your link. Anyone who opens it is noted as your introduction.
        </p>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(intro)}`}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-white px-5 text-sm font-bold text-ink"
        >
          <Share2 className="h-4 w-4" /> Share my link on WhatsApp
        </a>
      </div>
    </div>
  );
}

function ReferralReady({ business, wa }: { business: string; wa: string }) {
  const ref = useScrollIntoView<HTMLDivElement>();
  return (
    <div ref={ref} className="py-4 text-center" role="status">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink bg-yellow-cta shadow-pixel">
        <PartyPopper className="h-7 w-7 text-ink" />
      </span>
      <h3 className="mt-5 font-display text-2xl font-bold text-ink">One tap to lock {business}</h3>
      <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-ink/65">
        Send the details to us on WhatsApp. The first partner to register a business owns it for 90 days.
      </p>
      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        className="btn-lift mx-auto mt-6 flex h-14 w-full max-w-sm items-center justify-center gap-2 rounded-full border-2 border-ink bg-[#25D366] text-base font-bold text-ink shadow-pixel"
      >
        <MessageCircle className="h-5 w-5" /> Send referral on WhatsApp
      </a>
    </div>
  );
}

function SubmitButton({
  status,
  children,
  busy = "Sending...",
}: {
  status: Status;
  children: ReactNode;
  busy?: string;
}) {
  return (
    <>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-lift inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-yellow-cta px-6 font-bold text-ink shadow-pixel disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status === "sending" ? busy : children}
      </button>
      {status === "error" && (
        <p className="mt-3 text-sm font-semibold text-[#e0294a]">
          Something went wrong. Please try again, or message us on WhatsApp.
        </p>
      )}
    </>
  );
}

function ApplyForm() {
  const [f, setF] = useState({
    name: "",
    whatsapp: "",
    email: "",
    city: "",
    role: "Student" as (typeof ROLES)[number],
    college: "",
    businessTypes: [] as string[],
    social: "",
    video: "",
    is18: false,
    agree: false,
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [code, setCode] = useState("");
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const data = { kind: "application" as const, ...f };
    const parsed = partnerApplicationSchema.safeParse(data);
    if (!parsed.success) {
      const errs = errorsFrom(parsed.error.issues);
      for (const k of Object.keys(errs)) if (friendly[k]) errs[k] = friendly[k];
      setErrors(errs);
      document.getElementById(`p-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setErrors({});
    const c = partnerCodeFor(f.name, f.whatsapp);
    setCode(c);
    rememberMyCode(c);
    setStatus("done");
  }

  if (status === "done" && code) {
    const wa = waLink(
      waMessage("Hi Pixorra! 👋 I want to join the Partner Program.", [
        ["Partner code", code],
        ["Name", f.name],
        ["WhatsApp", f.whatsapp],
        ["Email", f.email],
        ["City", f.city],
        ["I am a", f.role],
        ["College", f.role === "Student" ? f.college : ""],
        ["Businesses I know", f.businessTypes.join(", ")],
        ["Instagram / LinkedIn", f.social],
        ["Intro video", f.video],
      ]),
    );
    return <CodeReveal name={f.name} code={code} wa={wa} />;
  }

  const err = (k: string) => errors[k];
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="p-name" error={err("name")}>
          <input id="p-name" className={inputCls} value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" aria-invalid={!!err("name")} />
        </Field>
        <Field label="WhatsApp number" name="p-whatsapp" error={err("whatsapp")}>
          <input id="p-whatsapp" className={inputCls} value={f.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="tel" autoComplete="tel" placeholder="98765 43210" aria-invalid={!!err("whatsapp")} />
        </Field>
        <Field label="Email" name="p-email" error={err("email")}>
          <input id="p-email" type="email" className={inputCls} value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" aria-invalid={!!err("email")} />
        </Field>
        <Field label="City" name="p-city" error={err("city")}>
          <input id="p-city" className={inputCls} value={f.city} onChange={(e) => set("city", e.target.value)} autoComplete="address-level2" placeholder="Kolkata" aria-invalid={!!err("city")} />
        </Field>
      </div>

      <div>
        <span className="text-sm font-bold text-ink">I am a</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {ROLES.map((r) => (
            <button key={r} type="button" onClick={() => set("role", r)} aria-pressed={f.role === r}
              className={`rounded-full border-2 px-4 py-1.5 text-sm font-bold transition ${f.role === r ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink/70 hover:border-ink"}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {f.role === "Student" && (
        <Field label="College and year" name="p-college" hint="optional">
          <input id="p-college" className={inputCls} value={f.college} onChange={(e) => set("college", e.target.value)} placeholder="MAKAUT, 2nd year" list="p-colleges" />
          <datalist id="p-colleges">
            <option value="MAKAUT" />
          </datalist>
        </Field>
      )}

      <div>
        <span className="text-sm font-bold text-ink">What kinds of businesses do you know?</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {BUSINESS_TYPES.map((t) => {
            const on = f.businessTypes.includes(t);
            return (
              <button key={t} type="button" aria-pressed={on}
                onClick={() => set("businessTypes", on ? f.businessTypes.filter((x) => x !== t) : [...f.businessTypes, t])}
                className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition ${on ? "border-ink bg-yellow-cta text-ink" : "border-ink/15 bg-white text-ink/70 hover:border-ink"}`}>
                {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />} {t}
              </button>
            );
          })}
        </div>
        {err("businessTypes") && <span className="mt-1 block text-xs font-semibold text-[#e0294a]">{err("businessTypes")}</span>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Instagram or LinkedIn" name="p-social" hint="optional">
          <input id="p-social" className={inputCls} value={f.social} onChange={(e) => set("social", e.target.value)} placeholder="@yourhandle" />
        </Field>
        <Field label="1-minute intro video link" name="p-video" hint="optional">
          <input id="p-video" className={inputCls} value={f.video} onChange={(e) => set("video", e.target.value)} placeholder="Drive, YouTube or Instagram link" />
        </Field>
      </div>
      <p className="-mt-2 text-xs text-ink/50">
        Tell us about yourself in Hindi or English. No link? You can send the video on WhatsApp later.
      </p>

      <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={f.website} onChange={(e) => set("website", e.target.value)} name="website" />

      <div className="space-y-3 rounded-2xl bg-cream p-4">
        <Tick name="p-is18" checked={f.is18} onChange={(v) => set("is18", v)} error={err("is18")}>
          I am 18 or older.
        </Tick>
        <Tick name="p-agree" checked={f.agree} onChange={(v) => set("agree", v)} error={err("agree")}>
          I agree to the partner rules above, and to Pixorra keeping these details to run the
          program. We never share them.
        </Tick>
      </div>

      <SubmitButton status={status} busy="Making your code...">
        Apply and get my code
      </SubmitButton>
    </form>
  );
}

function ReferForm() {
  const [f, setF] = useState({
    partnerCode: "",
    businessName: "",
    ownerName: "",
    ownerPhone: "",
    city: "",
    businessType: "",
    need: "",
    ownerKnows: false,
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));

  // Fill in the code of a partner who applied on this phone.
  useEffect(() => {
    const c = myCode();
    if (c) setF((p) => (p.partnerCode ? p : { ...p, partnerCode: c }));
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const data = { kind: "referral" as const, ...f };
    const parsed = referralSchema.safeParse(data);
    if (!parsed.success) {
      const errs = errorsFrom(parsed.error.issues);
      for (const k of Object.keys(errs)) if (friendly[k]) errs[k] = friendly[k];
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("done");
  }

  if (status === "done") {
    const wa = waLink(
      waMessage("Hi Pixorra! 🤝 New business referral.", [
        ["Partner code", f.partnerCode.trim().toUpperCase()],
        ["Business", f.businessName],
        ["Owner", f.ownerName],
        ["Owner's phone", f.ownerPhone],
        ["City / area", f.city],
        ["Type", f.businessType],
        ["They need", f.need],
        ["Owner knows you'll call", "Yes"],
      ]),
    );
    return <ReferralReady business={f.businessName} wa={wa} />;
  }

  const err = (k: string) => errors[k];
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <p className="rounded-2xl bg-cream px-4 py-3 text-sm text-ink/70">
        For partners with a code. Don't have one yet?{" "}
        <a href="#apply" className="font-bold text-ink underline underline-offset-2">Apply first</a>, it takes 2 minutes.
      </p>
      <Field label="Your partner code" name="r-code" error={err("partnerCode")}>
        <input id="r-code" className={`${inputCls} uppercase`} value={f.partnerCode} onChange={(e) => set("partnerCode", e.target.value)} placeholder="P-RIYA-210" aria-invalid={!!err("partnerCode")} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Business name" name="r-biz" error={err("businessName")}>
          <input id="r-biz" className={inputCls} value={f.businessName} onChange={(e) => set("businessName", e.target.value)} aria-invalid={!!err("businessName")} />
        </Field>
        <Field label="Owner's name" name="r-owner" error={err("ownerName")}>
          <input id="r-owner" className={inputCls} value={f.ownerName} onChange={(e) => set("ownerName", e.target.value)} aria-invalid={!!err("ownerName")} />
        </Field>
        <Field label="Owner's phone" name="r-phone" error={err("ownerPhone")}>
          <input id="r-phone" className={inputCls} value={f.ownerPhone} onChange={(e) => set("ownerPhone", e.target.value)} inputMode="tel" placeholder="98765 43210" aria-invalid={!!err("ownerPhone")} />
        </Field>
        <Field label="City and area" name="r-city" error={err("city")}>
          <input id="r-city" className={inputCls} value={f.city} onChange={(e) => set("city", e.target.value)} placeholder="Salt Lake, Kolkata" aria-invalid={!!err("city")} />
        </Field>
        <Field label="Type of business" name="r-type" error={err("businessType")}>
          <select id="r-type" className={inputCls} value={f.businessType} onChange={(e) => set("businessType", e.target.value)} aria-invalid={!!err("businessType")}>
            <option value="">Choose one</option>
            {BUSINESS_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="What do they need?" name="r-need" hint="optional">
          <select id="r-need" className={inputCls} value={f.need} onChange={(e) => set("need", e.target.value)}>
            <option value="">Choose one</option>
            {NEEDS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>
      <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={f.website} onChange={(e) => set("website", e.target.value)} name="website" />
      <div className="rounded-2xl bg-cream p-4">
        <Tick name="r-knows" checked={f.ownerKnows} onChange={(v) => set("ownerKnows", v)} error={err("ownerKnows")}>
          The owner knows Pixorra will call them.
        </Tick>
      </div>
      <div className="flex items-center gap-2 text-xs text-ink/50">
        <IndianRupee className="h-3.5 w-3.5" /> A referral fee applies when they choose a website plan.
        The first partner to record a business is credited for 90 days.
      </div>
      <SubmitButton status={status}>Register business</SubmitButton>
    </form>
  );
}
