import { useEffect, useMemo, useRef, useState } from "react";
import { RealCassette, RealPhone, RealTv } from "./RealItems";

// "The dream": a notes window over a rainbow trail of folders.
// Folders are drawn in code; the objects are real photos (see ASSETS.md).

type Seg = { t: string; hl?: boolean };
const NOTE: Seg[][] = [
  [{ t: "the internet has one rule: if they can't find you, you don't exist." }],
  [{ t: "your shop is great. google just hasn't met it yet." }],
  [{ t: "your competitor isn't better than you. just easier to find." }],
  [{ t: "we fix that. ", hl: false }, { t: "website, whatsapp ai, google maps. one team.", hl: true }],
  [{ t: "free demo in 48 hours. pay only if you love it." }],
  [{ t: "or skip it. your competitor says thanks." }],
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

/** A Mac-style folder icon in any colour. */
function FolderIcon({ hue }: { hue: number }) {
  return (
    <svg viewBox="0 0 64 52" className="h-auto w-full drop-shadow-[0_3px_3px_rgba(17,17,17,0.18)]">
      <path d="M4 9a4 4 0 0 1 4-4h14.5l5 5H56a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill={`hsl(${hue} 78% 46%)`} />
      <path d="M4 17a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v27a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill={`hsl(${hue} 88% 62%)`} />
      <path d="M4 17a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v3H4z" fill="#fff" opacity="0.28" />
    </svg>
  );
}

function Folders({ ctrl, count, size, on, className = "" }: { ctrl: [number, number][]; count: number; size: string; on: boolean; className?: string }) {
  const pts = useMemo(() => trail(ctrl, count), [ctrl, count]);
  return (
    <div className={`pointer-events-none absolute inset-0 isolate z-0 ${className}`} aria-hidden>
      {pts.map(([x, y], i) => {
        const edge = Math.min(i, count - 1 - i);
        const fade = edge < 8 ? 0.25 + (edge / 8) * 0.75 : 1;
        return (
          <div
            key={i}
            className={`dream-folder absolute ${size} ${on ? "is-on" : ""}`}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              zIndex: i,
              ["--o" as string]: fade,
              animationDelay: `${i * 22}ms, ${1400 + i * 45}ms`,
            }}
          >
            <FolderIcon hue={(350 - (i / (count - 1)) * 300 + 360) % 360} />
          </div>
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
          <RealCassette className="absolute -left-6 -top-[4.2rem] z-20 md:-left-24 md:-top-6" style={{ ["--r" as string]: "-10deg" }} size="w-16 md:w-20" />
          <RealPhone className="absolute -right-3 -top-[5.5rem] z-20 md:-right-20 md:top-14" style={{ ["--r" as string]: "8deg" }} size="w-7 md:w-10" label={false} />
          <RealTv className="absolute -bottom-14 -left-4 z-20 md:-bottom-6 md:-left-32" style={{ ["--r" as string]: "-4deg" }} size="w-20 md:w-28" />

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
