import { OSWindow } from "./OSWindow";

// Little things that float up behind the note: the pieces of a business that gets found.
const FLOATERS = [
  { t: "website.html", c: "bg-white", x: 6, d: 15, delay: 0 },
  { t: "★★★★★", c: "bg-pixel-yellow", x: 22, d: 18, delay: 5 },
  { t: "📍 found on maps", c: "bg-white", x: 78, d: 16, delay: 2 },
  { t: "whatsapp ✓✓", c: "bg-[#d9fdd3]", x: 88, d: 19, delay: 8 },
  { t: "new-lead.txt", c: "bg-white", x: 12, d: 20, delay: 10 },
  { t: "♥", c: "bg-pixel-pink text-white", x: 64, d: 14, delay: 6 },
  { t: "menu.pdf", c: "bg-white", x: 40, d: 21, delay: 12 },
  { t: "booked ✓", c: "bg-[#e0f2ff]", x: 70, d: 17, delay: 11 },
  { t: "✦", c: "bg-white", x: 50, d: 13, delay: 3 },
];

/** A short note on why Pixorra exists, over a soft rainbow with things floating up. */
export function DreamNote() {
  return (
    <section id="dream" className="relative overflow-hidden border-y-2 border-ink">
      <div className="dream-rainbow absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {FLOATERS.map((f, i) => (
          <span
            key={i}
            className={`dream-float absolute bottom-0 whitespace-nowrap rounded-md border-2 border-ink px-2 py-1 font-mono text-[10px] font-bold text-ink shadow-[2px_2px_0_0_#111] md:text-xs ${f.c} ${i > 5 ? "hidden md:inline-block" : ""}`}
            style={{ left: `${f.x}%`, animationDuration: `${f.d}s`, animationDelay: `-${f.delay}s` }}
          >
            {f.t}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-2xl px-6 py-20 md:py-28">
        <OSWindow title="the-dream.txt" bar="bg-white" className="[&>div]:bg-white/60">
          <div className="space-y-4 bg-white/80 p-5 backdrop-blur-[3px] text-lg leading-relaxed text-ink/80 md:p-9 md:text-2xl md:leading-relaxed">
            <p className="font-display font-bold text-ink">Here’s the thing.</p>
            <p>
              Everyone has the same tools now. The same AI, the same website builders, the same apps.
            </p>
            <p>So the tools were never the difference. The people using them are.</p>
            <p>
              A café in Salt Lake can look as good online as a chain in Mumbai. It just needs
              someone who cares enough to do it properly.
            </p>
            <p className="font-display font-bold text-ink">
              That’s the dream: every good local business, found. 🌈
            </p>
          </div>
        </OSWindow>
      </div>
    </section>
  );
}
