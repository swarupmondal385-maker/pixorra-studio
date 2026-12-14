import { Draggable } from "./Draggable";
import { ArrowRight, Play } from "lucide-react";
import { calBookingUrl, calDataAttributes } from "@/lib/cal";
import { MarkerHighlight } from "./MarkerHighlight";
import { Signature } from "./Signature";

const TEAM = [
  {
    name: "Swarup",
    role: "CEO",
    title: "CEO, Pixorra Studio",
    short: "CEO",
    photo: "/founder-swarup.webp",
    tag: "bg-pixel-pink",
  },
  {
    name: "Sumjit",
    role: "CTO",
    title: "CTO, Pixorra Studio",
    short: "CTO",
    photo: "/cto-sumjit.webp",
    tag: "bg-[#3b82f6]",
  },
];

/** kree8-style final note, signed by the CEO and the CTO. */
export function FinalNote() {
  return (
    <section className="bg-dotgrid relative overflow-hidden pb-16 pt-12 md:pb-32 md:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-pixel-pink/15 blur-3xl"
      />
      <div className="reveal mx-auto flex max-w-4xl items-center gap-3 px-5 md:px-8">
        <span className="os-kicker">
          Final note
        </span>
        <span className="h-px flex-1 bg-ink/10" />
      </div>

      <div className="relative mx-auto mt-6 max-w-4xl px-3 sm:px-5 md:mt-10 md:px-8">
        <div className="reveal relative overflow-hidden rounded-[1.4rem] border-2 border-ink bg-[#fffdf7] shadow-[7px_7px_0_0_#111]">
        <div className="flex h-9 items-center gap-1.5 border-b-2 border-ink bg-[#f4f2ec] px-3.5">
          <span className="os-dot bg-pixel-pink" />
          <span className="os-dot bg-pixel-yellow" />
          <span className="os-dot bg-pixel-green" />
          <span className="mx-auto pr-12 font-mono text-xs font-semibold text-ink/55">a-note-from-us.txt</span>
        </div>
        <Draggable className="absolute right-4 top-14 hidden sm:block md:right-8 md:top-16" style={{ zIndex: 5 }}>
          <div className="-rotate-6 rounded-md border-2 border-ink bg-[#d9fdd3] px-3 py-2 font-hand text-lg leading-tight text-ink shadow-[3px_3px_0_0_#111]">
            made with ♥<br />in Kolkata
          </div>
        </Draggable>
        <div className="relative max-w-2xl px-5 py-7 text-lg leading-relaxed text-ink/80 sm:px-8 md:px-12 md:py-12 md:text-2xl md:leading-relaxed">
          <p>Thanks for reading this far. One last thing...</p>
          <p className="mt-6">
            Pixorra is for owners who care about how people see their business, and who know that
            the business that replies first, wins.
          </p>
          <p className="mt-6">
            If that’s you, we’ll make sure you never have to worry about websites, Google or
            WhatsApp again. That’s our promise.
          </p>
          <p className="mt-6">
            Someday, you’ll look back at today. And you’ll remember two things:
          </p>
          <p className="mt-6 text-ink">
            The moment your phone started ringing. And the team that helped you get there.
          </p>

          <div className="mt-12 space-y-1 text-ink/45">
            <p>You don’t need ten vendors.</p>
            <p>You don’t need an agency that disappears.</p>
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-2 font-display text-3xl font-bold text-ink md:text-5xl">
            You just need
            <MarkerHighlight color="var(--pixel-yellow)">
              <span className="inline-flex items-center gap-2">Pixorra</span>
            </MarkerHighlight>
          </p>

          {/* Sign-off from the two people who run Pixorra */}
          <div className="mt-8 grid max-w-2xl grid-cols-2 gap-4 sm:mt-12 sm:gap-8">
            {TEAM.map((p, i) => (
              <figure key={p.name} className="min-w-0">
                <Signature
                  name={p.name}
                  delay={i * 1.2}
                  className="-ml-1 w-[140px] sm:-ml-2 sm:w-[260px]"
                />
                <figcaption className="mt-1 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3.5">
                  <span className="relative shrink-0">
                    <img
                      src={p.photo}
                      alt={`${p.name}, ${p.role} of Pixorra Studio`}
                      loading="lazy"
                      width={64}
                      height={64}
                      className="h-12 w-12 rounded-full object-cover sm:h-16 sm:w-16 shadow-[0_10px_30px_-10px_rgba(17,17,17,0.45)] ring-4 ring-white"
                    />
                    <span
                      aria-hidden
                      className={`absolute -bottom-1 -right-1 rounded-full border-2 border-white px-1.5 py-0.5 font-pixel text-[7px] leading-none text-white ${p.tag}`}
                    >
                      {p.short}
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-base font-bold text-ink">{p.name}</span>
                    <span className="block text-sm font-semibold text-ink/55">{p.title}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={calBookingUrl}
              {...calDataAttributes}
              className="btn-aqua btn-lift group inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-ink px-7 text-base font-bold text-ink"
            >
              Book free demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#work"
              className="btn-aqua-white btn-lift inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-ink px-7 text-base font-bold text-ink"
            >
              <Play className="h-4 w-4 text-pixel-pink" fill="currentColor" /> See our work
            </a>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
