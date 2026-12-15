import { useState } from "react";
import { ArrowRight, Check, MapPin, Play, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { calBookingUrl, calDataAttributes } from "@/lib/cal";

type K = "website" | "whatsapp" | "maps" | "reel";
const DETAILS: Record<K, { title: string; hook: string; get: string[]; tint: string }> = {
  website: {
    title: "A website that sells",
    hook: "Not a pretty brochure. A website built to make people call, WhatsApp or book.",
    get: [
      "Custom design for your brand, no templates",
      "Loads fast on every phone",
      "Click-to-call, WhatsApp and booking buttons",
      "Enquiry forms that land in your CRM",
      "Ready for Google from day one",
      "Simple dashboard to edit text and photos",
    ],
    tint: "bg-[#fff1f7]",
  },
  whatsapp: {
    title: "WhatsApp AI, 24/7",
    hook: "Your business replies in seconds, even at 2 AM, and books the customer for you.",
    get: [
      "AI bot trained on your prices, timings and services",
      "Instant replies, day and night",
      "Books appointments and sends reminders",
      "Follows up with leads who went quiet",
      "Hands the chat to you when a human is needed",
    ],
    tint: "bg-[#e9fbe9]",
  },
  maps: {
    title: "Found on Google Maps",
    hook: "When someone nearby searches for what you sell, they should find you first.",
    get: [
      "Google Business Profile set up and optimised",
      "Photos, services and timings done right",
      "Review collection system for happy customers",
      "Search-friendly website structure",
      "Local keywords for your area",
    ],
    tint: "bg-[#eaf6ff]",
  },
  reel: {
    title: "Reels that get calls",
    hook: "Content that makes your business look big, so people trust you before they call.",
    get: [
      "UGC-style videos made for your niche",
      "Shot and edited in 4K at 60 fps",
      "Custom ads and reels",
      "Designed posts every month",
      "Posting schedule handled for you",
    ],
    tint: "bg-[#fffbe0]",
  },
};

const TILES: {
  k: K;
  label: string;
  sub: string;
  bg: string;
  pos: string;
  delay: string;
}[] = [
  { k: "website", label: "Website", sub: "that sells", bg: "bg-[#ffe3f0]", pos: "md:left-0 md:top-0", delay: "0s" },
  { k: "whatsapp", label: "WhatsApp AI", sub: "replies 24/7", bg: "bg-[#dcfbdc]", pos: "md:right-0 md:top-0", delay: "0.8s" },
  { k: "maps", label: "Google Maps", sub: "found nearby", bg: "bg-[#dff1ff]", pos: "md:left-0 md:bottom-0", delay: "1.6s" },
  { k: "reel", label: "Reels", sub: "that get calls", bg: "bg-[#fff6c9]", pos: "md:right-0 md:bottom-0", delay: "2.4s" },
];

function TileArt({ k }: { k: K }) {
  if (k === "website")
    return (
      <div className="overflow-hidden rounded-lg border-2 border-ink bg-white">
        <div className="flex items-center gap-1 border-b-2 border-ink bg-cream px-2 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-pixel-pink" />
          <span className="h-1.5 w-1.5 rounded-full bg-pixel-yellow" />
          <span className="h-1.5 w-1.5 rounded-full bg-pixel-green" />
        </div>
        <div className="space-y-1.5 p-2.5">
          <div className="h-2.5 w-4/5 rounded bg-ink" />
          <div className="h-2.5 w-3/5 rounded bg-ink" />
          <div className="flex gap-1.5 pt-1">
            <span className="machine-blink h-4 w-14 rounded-full border border-ink bg-yellow-cta" />
            <span className="h-4 w-10 rounded-full border border-ink bg-white" />
          </div>
        </div>
      </div>
    );
  if (k === "whatsapp")
    return (
      <div className="space-y-1.5 rounded-lg border-2 border-ink bg-[#efeae2] p-2.5 text-[10px] leading-snug">
        <div className="mr-6 rounded-md rounded-tl-none bg-white px-2 py-1">Open today? 🙂</div>
        <div className="ml-6 rounded-md rounded-tr-none bg-[#d9fdd3] px-2 py-1">Yes! Book 5pm? ✅</div>
        <div className="os-typing inline-flex gap-1 rounded-md bg-white px-2 py-1.5">
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  if (k === "maps")
    return (
      <div className="relative h-[4.6rem] overflow-hidden rounded-lg border-2 border-ink bg-[#e8f1fb]">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_47%,#fff_47%,#fff_53%,transparent_53%),linear-gradient(0deg,transparent_45%,#fff_45%,#fff_55%,transparent_55%)] bg-[length:46px_46px]" />
        <MapPin className="machine-drop absolute left-1/2 top-2 h-7 w-7 -translate-x-1/2 fill-pixel-pink text-ink" />
        <div className="absolute inset-x-2 bottom-1.5 flex items-center justify-between rounded bg-white px-1.5 py-0.5 text-[9px] font-bold">
          You <span className="flex text-[#f5b301]">{"★★★★★"}</span>
        </div>
      </div>
    );
  return (
    <div className="relative grid h-[4.6rem] place-items-center overflow-hidden rounded-lg border-2 border-ink bg-[linear-gradient(160deg,#ffe0f0,#fff3b8)]">
      <img src="/mascot/pixor-peace-grey-hoodie.webp" alt="" loading="lazy" className="absolute bottom-0 h-[90%] object-contain" />
      <span className="relative grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-white/90">
        <Play className="ml-0.5 h-4 w-4" fill="currentColor" />
      </span>
      <span className="absolute left-1.5 top-1.5 rounded-full bg-ink px-1.5 py-0.5 font-pixel text-[6px] text-white">4K</span>
    </div>
  );
}

/** "Solution": one Pixorra hub, four parts wired into it. Tap a part to see what you get. */
export function StoryCollage() {
  const [open, setOpen] = useState<K | null>(null);
  const d = open ? DETAILS[open] : null;
  return (
    <div className="reveal machine relative mx-auto mt-12 max-w-4xl px-5 md:px-8">
      <div className="relative md:h-[30rem]">
        {/* wires: hub to every part, with data dots running along them */}
        <svg
          aria-hidden
          viewBox="0 0 800 480"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        >
          {[
            "M400 240 C 330 240, 300 110, 190 110",
            "M400 240 C 470 240, 500 110, 610 110",
            "M400 240 C 330 240, 300 370, 190 370",
            "M400 240 C 470 240, 500 370, 610 370",
          ].map((path, i) => (
            <g key={i}>
              <path d={path} fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" className="machine-wire" />
              <path d={path} fill="none" stroke="var(--pixel-pink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 14" className="machine-flow" />
              <circle r="6" fill={["#ff4fa3", "#34c759", "#3aa0ff", "#ffcc00"][i]} stroke="#111" strokeWidth="2">
                <animateMotion dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" path={path} keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
              </circle>
            </g>
          ))}
        </svg>

        {/* the hub */}
        <div className="relative z-10 mx-auto mb-8 w-52 md:absolute md:left-1/2 md:top-1/2 md:mb-0 md:-translate-x-1/2 md:-translate-y-1/2">
          <div aria-hidden className="machine-ring absolute -inset-3 rounded-[2rem]" />
          <div className="relative overflow-hidden rounded-[1.4rem] border-2 border-ink bg-white shadow-[6px_6px_0_0_#111]">
            <div className="flex h-7 items-center gap-1 border-b-2 border-ink bg-cream px-2.5">
              <span className="os-dot bg-pixel-pink" />
              <span className="os-dot bg-pixel-yellow" />
              <span className="os-dot bg-pixel-green" />
              <span className="mx-auto pr-6 font-mono text-[10px] font-semibold text-ink/55">pixorra.os</span>
            </div>
            <div className="grid place-items-center bg-pixel-yellow px-3 pb-3 pt-2">
              <img src="/mascot/pixor-wave-white.webp" alt="Pixor, the Pixorra mascot" className="os-wiggle h-24 object-contain" />
              <p className="mt-1 text-center font-display text-sm font-bold leading-tight text-ink">
                1 team. 1 number.
                <br />
                <span className="font-hand text-base font-normal">no more 5 vendors :)</span>
              </p>
            </div>
          </div>
        </div>

        {/* the four parts */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 md:contents">
          {TILES.map((t) => (
            <button
              key={t.k}
              type="button"
              onClick={() => setOpen(t.k)}
              aria-label={`See what you get: ${t.k}`}
              data-k={t.k}
              className={`machine-tile group relative z-10 text-left md:absolute md:w-[15.5rem] ${t.pos}`}
              style={{ animationDelay: t.delay }}
            >
              <div className={`rounded-2xl border-2 border-ink p-2.5 shadow-[4px_4px_0_0_#111] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-1 group-hover:shadow-[7px_7px_0_0_#111] md:p-3 ${t.bg}`}>
                <div className="mb-2 flex items-baseline justify-between gap-1">
                  <span className="font-display text-[15px] font-bold leading-none text-ink md:text-lg">{t.label}</span>
                  <span className="font-hand text-sm leading-none text-ink/70 md:text-base">{t.sub}</span>
                </div>
                <TileArt k={t.k} />
                <span className="mt-2.5 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-white px-2.5 py-0.5 text-[10px] font-bold text-ink md:text-[11px]">
                  <Plus className="h-3 w-3 transition-transform group-hover:rotate-90" /> What you get
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-md rounded-[1.75rem] border-2 border-ink p-0 shadow-[8px_8px_0_0_#111]">
          {d && (
            <div>
              <div className={`rounded-t-[1.6rem] border-b-2 border-ink p-6 ${d.tint}`}>
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl font-bold text-ink">
                    {d.title}
                  </DialogTitle>
                  <DialogDescription className="text-base text-ink/70">{d.hook}</DialogDescription>
                </DialogHeader>
              </div>
              <div className="p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">
                  What you get
                </p>
                <ul className="mt-3 space-y-2.5">
                  {d.get.map((g) => (
                    <li key={g} className="flex items-start gap-2.5 text-[15px] text-ink/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-pixel-green" strokeWidth={3} />
                      {g}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-xl bg-cream px-3 py-2 text-sm font-semibold text-ink/70">
                  {open === "reel"
                    ? "Part of the monthly Social Media Content plan."
                    : "Included in the Growth Package, from ₹19,999."}
                </p>
                <a
                  href={calBookingUrl}
                  {...calDataAttributes}
                  className="btn-lift mt-5 flex h-12 items-center justify-center gap-2 rounded-full border-2 border-ink bg-yellow-cta font-bold shadow-pixel"
                >
                  Book free demo <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
