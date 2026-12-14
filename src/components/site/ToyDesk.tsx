import { useState } from "react";
import { Draggable } from "./Draggable";
import { CrtTv } from "./toys/CrtTv";
import { GrowPlant } from "./toys/GrowPlant";
import { PixorSprite } from "./toys/PixorSprite";
import { RetroPhone } from "./toys/RetroPhone";
import { playLevelUp } from "./toys/chiptune";

const Label = ({ children, className = "" }: { children: string; className?: string }) => (
  <span className={`pointer-events-none absolute whitespace-nowrap font-hand text-lg leading-none text-ink/60 md:text-xl ${className}`}>
    {children}
  </span>
);

/** Pixor running along the bottom of the desk. Tap to make Pixor jump. */
function Runner() {
  const [jump, setJump] = useState(0);
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-2 h-12 md:bottom-3 md:h-14">
      <div className="pixor-track pointer-events-none absolute bottom-0 h-full">
        <button
          type="button"
          aria-label="Pixor is running. Tap to make Pixor jump."
          onClick={() => {
            setJump((j) => j + 1);
            playLevelUp();
          }}
          className="pointer-events-auto h-full outline-none"
        >
          <span key={jump} className={`block h-full ${jump ? "pixor-jump" : ""}`}>
            <PixorSprite className="h-full w-auto" />
          </span>
        </button>
      </div>
    </div>
  );
}

/** A little desk of toys, in the spirit of an old computer desktop. Everything here is drawn in code. */
export function ToyDesk() {
  return (
    <section id="toys" className="bg-dotgrid relative overflow-hidden py-12 md:py-24">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="os-kicker">Toy box</span>
          <span className="h-px flex-1 bg-ink/10" />
        </div>
        <h2 className="mt-5 font-display text-[1.9rem] font-bold leading-[1.1] tracking-[-0.02em] text-ink md:text-5xl">
          Go on, play a little. <span className="text-ink/35">Websites can be fun.</span>
        </h2>
      </div>

      <div className="toy-desk relative mx-3 mt-7 h-[300px] overflow-hidden rounded-[1.6rem] border-2 border-ink shadow-[6px_6px_0_0_#111] md:mx-auto md:mt-10 md:h-[380px] md:max-w-5xl md:rounded-[2rem]">
        {/* phone */}
        <RetroPhone className="absolute left-[6%] top-[9%] w-[64px] md:left-[9%] md:top-[12%] md:w-[84px]" style={{ zIndex: 3 }} />
        <Label className="left-[3%] top-[62%] -rotate-3 md:left-[7%] md:top-[64%]">press &amp; hold ♪</Label>

        {/* plant */}
        <GrowPlant className="absolute left-[33%] top-[22%] w-[62px] md:left-[34%] md:top-[24%] md:w-[90px]" style={{ zIndex: 3 }} />
        <Label className="left-[28%] top-[62%] rotate-2 md:left-[32%] md:top-[64%]">tap to water</Label>

        {/* tv */}
        <CrtTv className="absolute right-[4%] top-[6%] w-[150px] md:right-[24%] md:top-[8%] md:w-[210px]" style={{ zIndex: 3 }} />
        <Label className="right-[8%] top-[62%] -rotate-2 md:right-[27%] md:top-[66%]">tap to reboot</Label>

        {/* desktop-only extras */}
        <Draggable className="absolute right-[4%] top-[12%] hidden md:block" style={{ zIndex: 2 }}>
          <div className="w-36 rotate-3 border-2 border-ink bg-[#fff59d] p-3 font-hand text-lg leading-tight text-ink shadow-[4px_4px_0_0_#111]">
            to do:
            <br />✓ get found on Google
            <br />✓ reply on WhatsApp
            <br />☐ play with the TV
          </div>
        </Draggable>
        <Draggable className="absolute right-[7%] top-[58%] hidden md:block" style={{ zIndex: 2 }}>
          <div className="-rotate-6 rounded-full border-2 border-ink bg-white px-3 py-1.5 font-mono text-xs font-bold text-ink shadow-[3px_3px_0_0_#111]">
            (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧
          </div>
        </Draggable>

        {/* floor */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-ink/10" />
        <Runner />
      </div>
    </section>
  );
}
