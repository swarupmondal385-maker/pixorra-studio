import { ArrowRight, Gamepad2, Heart } from "lucide-react";
import { OSWindow } from "@/components/site/OSWindow";

/** Two side quests, side by side: the Playground (games + business score) and Pixorra Cares. */
export function PlayAndCares() {
  return (
    <section id="extras" className="bg-dotgrid relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <p className="reveal">
          <span className="os-kicker">Two more things</span>
        </p>
        <h2 className="reveal mt-4 font-display text-[2rem] font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
          Play a little. <span className="text-ink/35">Do a little good.</span>
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          {/* Playground */}
          <a href="/playground" className="reveal group block -rotate-1 transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0">
            <OSWindow title="playground.exe" bar="bg-[#ffe3f0]">
              <div className="relative overflow-hidden bg-ink p-5 text-white md:p-6">
                <div aria-hidden className="pg-scan pointer-events-none absolute inset-0" />
                <div className="relative flex items-center justify-between">
                  <span className="rounded-full bg-[#ff2d55] px-2.5 py-0.5 font-pixel text-[8px]">INSERT COIN</span>
                  <span className="font-mono text-xs text-white/50">4 games · 3 min</span>
                </div>
                <div className="relative mt-5 flex items-end gap-3">
                  <span className="playduo-count font-display text-6xl font-bold leading-none text-[#ffcc00]">???</span>
                  <span className="pb-1 font-mono text-sm text-white/50">/ 1000</span>
                </div>
                <p className="relative mt-2 font-display text-xl font-bold">Is your business leaking money?</p>
                <p className="relative mt-1 text-sm text-white/65">
                  Survive a WhatsApp rush, beat the shop next door on Maps, pass the 5-second website test. Get your score out of 1000.
                </p>
                <div className="relative mt-5 flex gap-2 text-xl">
                  {["💬", "📍", "🛒", "👀"].map((e, i) => (
                    <span key={e} className="playduo-badge grid h-10 w-10 place-items-center rounded-xl border-2 border-white/80 bg-white/10" style={{ animationDelay: `${i * 0.25}s` }}>
                      {e}
                    </span>
                  ))}
                </div>
                <span className="relative mt-6 inline-flex items-center gap-2 rounded-full border-2 border-white bg-[#ffcc00] px-5 py-2.5 text-sm font-bold text-ink transition-transform group-hover:scale-105">
                  <Gamepad2 className="h-4 w-4" /> Press start <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </OSWindow>
          </a>

          {/* Pixorra Cares */}
          <a href="/donate" className="reveal group block rotate-1 transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0">
            <OSWindow title="pixorra-cares.jpg" bar="bg-[#dcfbdc]">
              <div className="relative">
                <div className="grid grid-cols-2">
                  <img src="/donate/canopy.jpg" alt="Tall green trees seen from below" loading="lazy" className="h-44 w-full object-cover md:h-52" />
                  <img src="/donate/girl-meal.jpg" alt="A little girl sitting on the ground eating food" loading="lazy" className="h-44 w-full object-cover md:h-52" />
                </div>
                <span className="playduo-heart absolute left-1/2 top-[5.5rem] grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-2 border-ink bg-white shadow-[3px_3px_0_0_#111] md:top-[6.5rem]">
                  <Heart className="h-7 w-7 fill-pixel-pink text-ink" />
                </span>
                <div className="bg-white p-5 md:p-6">
                  <p className="font-display text-xl font-bold text-ink">A part of every project plants trees and feeds kids.</p>
                  <p className="mt-1 text-sm text-ink/65">
                    Some of what we earn funds saplings and warm meals. We share photos from the drives.
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pixel-green/30 px-5 py-2.5 text-sm font-bold text-ink">
                    See Pixorra Cares <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </OSWindow>
          </a>
        </div>
      </div>
    </section>
  );
}
