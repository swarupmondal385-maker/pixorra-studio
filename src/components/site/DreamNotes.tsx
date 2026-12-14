import { useEffect, useMemo, useRef, useState } from "react";
import { Draggable } from "./Draggable";

// "The dream": a notes window over a rainbow trail of folders.
// Folder, envelope and computer images: Microsoft Fluent Emoji 3D (MIT). Cat and alien: Fluent Emoji Animated (MIT).

type Seg = { t: string; hl?: boolean };
const NOTE: Seg[][] = [
  [{ t: "we all have the same tools now. the same ai, the same website builders, the same apps." }],
  [{ t: "yet most local businesses in india still don't show up when someone nearby searches for them." }],
  [{ t: "we don't think it's a tools problem. it's a care problem." }],
  [
    { t: "so we take the same tech everyone else has and " },
    { t: "turn it into websites, whatsapp replies and google listings that bring real customers through the door.", hl: true },
  ],
  [{ t: "we want every good local business to be impossible to miss." }],
  [{ t: "we're just getting started. book a free demo and tell us what you think." }],
];
const TOTAL = NOTE.flat().reduce((n, s) => n + s.t.length, 0);

/** Points along a smooth curve (Catmull-Rom) through the given control points, in % units. */
function trail(ctrl: [number, number][], count: number) {
  const pts: [number, number][] = [];
  const seg = ctrl.length - 1;
  for (let i = 0; i < count; i++) {
    const u = (i / (count - 1)) * seg;
    const k = Math.min(seg - 1, Math.floor(u));
    const t = u - k;
    const p0 = ctrl[Math.max(0, k - 1)], p1 = ctrl[k], p2 = ctrl[k + 1], p3 = ctrl[Math.min(seg, k + 2)];
    const f = (a: number, b: number, c: number, d: number) =>
      0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
    pts.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
  }
  return pts;
}

const WIDE: [number, number][] = [[-2, 30], [11, 80], [24, 22], [50, 10], [76, 22], [89, 80], [102, 38]];
const NARROW: [number, number][] = [[-4, 15], [20, 4], [50, 2], [80, 4], [104, 15]];
const NARROW_LOW: [number, number][] = [[-4, 86], [20, 97], [50, 99], [80, 97], [104, 86]];

function Folders({ ctrl, count, size, on, className = "" }: { ctrl: [number, number][]; count: number; size: string; on: boolean; className?: string }) {
  const pts = useMemo(() => trail(ctrl, count), [ctrl, count]);
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      {pts.map(([x, y], i) => {
        const edge = Math.min(i, count - 1 - i);
        const fade = edge < 10 ? 0.2 + (edge / 10) * 0.8 : 1;
        return (
          <img
            key={i}
            src="/retro/file-folder.webp"
            alt=""
            draggable={false}
            className={`dream-folder absolute ${size} ${on ? "is-on" : ""}`}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              filter: `hue-rotate(${-50 + (i / (count - 1)) * 330}deg) saturate(1.25)`,
              ["--o" as string]: fade,
              animationDelay: `${i * 28}ms`,
            }}
          />
        );
      })}
    </div>
  );
}

export function DreamNotes() {
  const box = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [typed, setTyped] = useState(TOTAL);

  // Start the typing when the section comes into view.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    setTyped(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOn(true);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!on || typed >= TOTAL) return;
    const id = window.setTimeout(() => setTyped((n) => Math.min(TOTAL, n + 2)), 16);
    return () => clearTimeout(id);
  }, [on, typed]);

  let left = typed;
  return (
    <section id="dream" ref={box} className="bg-dotgrid relative overflow-hidden py-24 md:py-28">
      <Folders ctrl={WIDE} count={92} size="w-11 xl:w-12" on={on} className="hidden md:block" />
      <Folders ctrl={NARROW} count={40} size="w-7" on={on} className="md:hidden" />
      <Folders ctrl={NARROW_LOW} count={40} size="w-7" on={on} className="md:hidden" />

      <div className="relative z-10 mx-auto flex max-w-[30rem] flex-col items-center px-4">
        <span className="rounded-full border border-ink/20 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink/55 shadow-sm">
          the dream
        </span>

        <div className="relative mt-6 w-full">
          <Draggable className="absolute -left-5 -top-[4.6rem] z-20 md:-left-16 md:-top-8" style={{ ["--r" as string]: "-8deg" }}>
            <img src="/retro/cat-anim.webp" alt="" draggable={false} loading="lazy" className="w-16 md:w-20" />
          </Draggable>
          <Draggable className="absolute -right-4 -top-9 z-20 md:-right-20 md:top-16">
            <img src="/retro/incoming-envelope.webp" alt="" draggable={false} loading="lazy" className="retro-bob w-14 md:w-16" />
          </Draggable>
          <Draggable className="absolute -bottom-10 -left-5 z-20 md:-bottom-6 md:-left-24">
            <img src="/retro/alien-monster-anim.webp" alt="" draggable={false} loading="lazy" className="w-12 md:w-14" />
          </Draggable>
          <Draggable className="absolute -bottom-12 -right-3 z-20 md:-bottom-4 md:-right-28">
            <img src="/retro/desktop-computer.webp" alt="" draggable={false} loading="lazy" className="retro-bob w-14 md:w-16" />
          </Draggable>

          <article className="overflow-hidden rounded-xl border border-ink/25 bg-white shadow-[0_18px_40px_-12px_rgba(17,17,17,0.25)]">
            <div className="relative flex h-8 items-center border-b border-ink/10 bg-[linear-gradient(#f6efc6,#ece2ae)] px-3">
              <span className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </span>
              <span className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 text-xs text-ink/50">
                <span className="h-3.5 w-3 rounded-[2px] border border-ink/20 bg-[linear-gradient(#ffd34d_35%,#fff_35%)]" />
                notes
              </span>
            </div>
            <div className="space-y-4 px-6 pb-6 pt-5 text-[1.05rem] leading-relaxed text-ink/55 md:px-7 md:text-[1.2rem]">
              {NOTE.map((para, pi) => (
                <p key={pi}>
                  {para.map((s, si) => {
                    const shown = Math.max(0, Math.min(s.t.length, left));
                    left -= s.t.length;
                    const vis = s.t.slice(0, shown);
                    const rest = s.t.slice(shown);
                    return (
                      <span key={si}>
                        {vis && <span className={s.hl ? "rounded bg-[#fff3a8] text-ink box-decoration-clone px-0.5" : ""}>{vis}</span>}
                        {shown < s.t.length && shown > 0 && <span className="dream-caret" />}
                        <span className="invisible">{rest}</span>
                      </span>
                    );
                  })}
                  {pi === NOTE.length - 1 && typed >= TOTAL && <span className="dream-caret" />}
                </p>
              ))}
              <div className="flex items-center justify-between pt-3">
                <div className="flex items-center gap-3">
                  <img src="/founder-swarup.webp" alt="Swarup, CEO of Pixorra" className="h-10 w-10 rounded-full object-cover shadow" />
                  <div className="leading-tight">
                    <div className="text-sm text-ink">swarup,</div>
                    <div className="text-sm text-ink/50">CEO</div>
                  </div>
                </div>
                <span className="-rotate-3 font-sign text-4xl text-ink md:text-5xl">pixorra</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
