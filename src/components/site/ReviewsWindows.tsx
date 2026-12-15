import { useRef, useState } from "react";
import { BadgeCheck, MoreHorizontal, Star } from "lucide-react";
import { Draggable } from "./Draggable";

// Same client reviews as before. Only the presentation changed.
const REVIEWS = [
  {
    name: "Aman Kapoor",
    when: "2 weeks ago",
    text: "Got my restaurant website done in 9 days. Looks premium, loads fast, and my online orders have already doubled. 10/10 recommend.",
    body: "bg-[#fff1f7]",
    bar: "bg-[#ffd3e6]",
    dot: "bg-pixel-pink",
    tilt: -2,
  },
  {
    name: "Neha Ramesh",
    when: "1 month ago",
    text: "The team is patient and extremely professional. They actually explain everything in simple language. Loved the final result.",
    body: "bg-[#eafaff]",
    bar: "bg-[#c6efff]",
    dot: "bg-pixel-cyan",
    tilt: 1.5,
  },
  {
    name: "Rohit Jadhav",
    when: "1 month ago",
    text: "Ran Google Ads with Pixorra for my coaching class — ₹8 lead cost down from ₹40 with my old agency. Proof is in the numbers.",
    body: "bg-[#fffbe0]",
    bar: "bg-[#fff0a6]",
    dot: "bg-pixel-yellow",
    tilt: -1,
  },
  {
    name: "Sanya Mehta",
    when: "2 months ago",
    text: "Shopify store came out beautiful. Mobile experience especially is top class. Customer support over WhatsApp is instant.",
    body: "bg-[#f3ecff]",
    bar: "bg-[#e0d1ff]",
    dot: "bg-pixel-purple",
    tilt: 2,
  },
  {
    name: "Vikram Iyer",
    when: "3 months ago",
    text: "Honest agency. No unnecessary upselling. They told me what I needed and what I didn't. Rare to find in this industry.",
    body: "bg-[#effbe9]",
    bar: "bg-[#cdf3bd]",
    dot: "bg-pixel-green",
    tilt: -1.5,
  },
  {
    name: "Divya Sharma",
    when: "3 months ago",
    text: "Branding + website package was worth every rupee. My clients keep complimenting the new look. Thank you Pixorra!",
    body: "bg-[#fff4e8]",
    bar: "bg-[#ffdcb8]",
    dot: "bg-pixel-orange",
    tilt: 1,
  },
];

type R = (typeof REVIEWS)[number];

function ReviewWindow({ r }: { r: R }) {
  const initials = r.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  const file = `${r.name.toLowerCase().replace(/\s+/g, "-")}.review`;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border-2 border-ink bg-white shadow-[5px_5px_0_0_#111]">
      <div className={`flex h-8 items-center gap-1.5 border-b-2 border-ink px-2.5 ${r.bar}`}>
        <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-[#28c840]" />
        <span className="mx-auto truncate font-mono text-[11px] font-semibold text-ink/60">{file}</span>
        <MoreHorizontal className="h-4 w-4 text-ink/60" aria-hidden />
      </div>
      <div className="flex gap-3 border-b border-ink/15 bg-white px-3 py-1 font-mono text-[10px] text-ink/50">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span className="ml-auto">★ 5.0</span>
      </div>
      <div className={`flex flex-1 flex-col p-4 md:p-5 ${r.body}`}>
        <div className="flex" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-pixel-yellow text-ink" strokeWidth={1.5} />
          ))}
        </div>
        <p className="mt-3 flex-1 font-display text-[1rem] font-semibold leading-snug text-ink md:text-[1.05rem]">
          “{r.text}”
        </p>
        <div className="mt-4 flex items-center gap-2.5 border-t-2 border-dashed border-ink/15 pt-3">
          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-xs font-bold text-ink ${r.dot}`}>
            {initials}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1 text-sm font-bold text-ink">
              {r.name} <BadgeCheck className="h-3.5 w-3.5 text-pixel-blue" />
            </div>
            <div className="text-xs text-ink/55">{r.when}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ReviewsWindows() {
  const strip = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const go = (i: number) => {
    const el = strip.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="bg-dotgrid relative overflow-hidden py-12 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="os-kicker">Reviews</span>
          <span className="h-px flex-1 bg-ink/10" />
        </div>
        <h2 className="mt-5 font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] text-ink md:text-5xl">
          Don’t take our word for it. <span className="text-ink/35">Take theirs.</span>
        </h2>
      </div>

      <div className="reviews-panel relative mx-2 mt-7 overflow-hidden rounded-[1.75rem] border-2 border-ink py-6 shadow-[6px_6px_0_0_#111] md:mx-auto md:mt-10 md:max-w-6xl md:rounded-[2.25rem] md:px-8 md:py-12">
        {/* phones: one swipeable row */}
        <div
          ref={strip}
          onScroll={(e) => {
            const el = e.currentTarget;
            const w = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
            setActive(Math.round(el.scrollLeft / (w + 14)));
          }}
          className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-3 md:hidden"
        >
          {REVIEWS.map((r) => (
            <div key={r.name} className="w-[82%] shrink-0 snap-center">
              <ReviewWindow r={r} />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-center gap-1.5 md:hidden">
          {REVIEWS.map((r, i) => (
            <button
              key={r.name}
              type="button"
              aria-label={`Show review ${i + 1}`}
              onClick={() => go(i)}
              className={`h-2.5 rounded-full border-2 border-ink transition-all ${i === active ? "w-6 bg-ink" : "w-2.5 bg-white"}`}
            />
          ))}
        </div>

        {/* larger screens: windows you can move around */}
        <div className="hidden grid-cols-3 gap-6 md:grid">
          {REVIEWS.map((r) => (
            <Draggable key={r.name}>
              <div style={{ transform: `rotate(${r.tilt}deg)` }}>
                <ReviewWindow r={r} />
              </div>
            </Draggable>
          ))}
        </div>
        <p className="mt-4 hidden text-center font-hand text-xl text-ink/60 md:block">psst… you can drag these around</p>
      </div>
    </section>
  );
}
