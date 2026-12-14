import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Draggable } from "./Draggable";
import { playRandomTune, playStatic } from "./toys/chiptune";

// Real photographed retro objects (Unsplash Licence photos, background removed).
// Each one does something: the screens are live, the phone rings, the radio plays.
// Sources are listed in ASSETS.md.

type Base = { className?: string; style?: CSSProperties; size?: string };

const shadow = "drop-shadow-[0_10px_14px_rgba(17,17,17,0.22)]";

/** Positions a live overlay over the screen of a photo, in percent of the photo. */
function Screen({ box, className = "", children }: { box: [number, number, number, number]; className?: string; children: ReactNode }) {
  const [l, t, w, h] = box;
  return (
    <div
      className={`pointer-events-none absolute overflow-hidden ${className}`}
      style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }}
    >
      {children}
    </div>
  );
}

/** A plain draggable photo that floats a little. */
export function RealThing({ src, className = "", style, size = "w-20" }: Base & { src: string }) {
  return (
    <Draggable className={className} style={style}>
      <img src={src} alt="" draggable={false} loading="lazy" decoding="async" className={`${size} h-auto ${shadow} retro-bob`} />
    </Draggable>
  );
}

/** The cassette: its two reels turn. */
export function RealCassette({ className = "", style, size = "w-20" }: Base) {
  return (
    <Draggable className={className} style={style}>
      <div className={`relative ${size} retro-bob`}>
        <img src="/real/cassette.webp" alt="" draggable={false} loading="lazy" decoding="async" className={`w-full h-auto ${shadow}`} />
        {[23.5, 66.5].map((x) => (
          <span
            key={x}
            className="real-reel pointer-events-none absolute aspect-square rounded-full"
            style={{ left: `${x}%`, top: "36.5%", width: "11%" }}
          />
        ))}
      </div>
    </Draggable>
  );
}

/** The Nokia: press and hold for a ringtone. The little screen lights up. */
export function RealPhone({ className = "", style, size = "w-10", label = true }: Base & { label?: boolean }) {
  const [on, setOn] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  const start = () => {
    if (stop.current) return;
    stop.current = playRandomTune();
    setOn(true);
  };
  const end = () => {
    stop.current?.();
    stop.current = null;
    setOn(false);
  };
  useEffect(() => end, []);
  return (
    <Draggable className={className} style={style} onPress={start} onRelease={end}>
      <button
        type="button"
        aria-label="Old phone. Press and hold to play a ringtone."
        aria-pressed={on}
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && start()}
        onKeyUp={end}
        onBlur={end}
        className={`relative block ${size} cursor-[inherit] outline-none ${on ? "retro-ring" : "retro-bob"}`}
      >
        <img src="/real/phone.webp" alt="" draggable={false} decoding="async" className={`w-full h-auto ${shadow}`} />
        <Screen box={[21.5, 14.5, 49, 13]} className={`rounded-[2px] ${on ? "bg-[#b9f27a]" : "bg-[#9fc46a]"} transition-colors`}>
          <div className="flex h-full flex-col items-center justify-center font-mono leading-none text-[#1f3a12]">
            {on ? (
              <span className="real-blink text-[7px] font-bold">♪ ♫ ♪</span>
            ) : (
              <>
                <span className="text-[5px] font-bold tracking-tight">PIXORRA</span>
                <span className="real-blink mt-[1px] text-[4px]">hold me</span>
              </>
            )}
          </div>
        </Screen>
        {on && <span className="real-notes pointer-events-none absolute -right-5 -top-6 font-hand text-xl text-ink/70">♪ ♫</span>}
        {label && (
          <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-hand text-base leading-none text-ink/55">
            hold me ♪
          </span>
        )}
      </button>
    </Draggable>
  );
}

const CHANNELS = ["static", "bars", "pixor", "live"] as const;

/** The orange TV: it is always on. Tap to change the channel. */
export function RealTv({ className = "", style, size = "w-28" }: Base) {
  const [ch, setCh] = useState(2);
  const [flick, setFlick] = useState(0);
  const tap = () => {
    setFlick((f) => f + 1);
    setCh((c) => (c + 1) % CHANNELS.length);
    playStatic(0.35);
  };
  const channel = CHANNELS[ch];
  return (
    <Draggable className={className} style={style} onRelease={(t) => t && tap()}>
      <button
        type="button"
        aria-label="Old TV. Tap to change the channel."
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && tap()}
        className={`relative block ${size} cursor-[inherit] outline-none retro-bob`}
      >
        <img src="/real/tv.webp" alt="" draggable={false} decoding="async" className={`w-full h-auto ${shadow}`} />
        <Screen box={[10, 22.5, 55.5, 57]} className="rounded-[18%/22%] bg-[#1a1d1c]">
          <div key={flick} className={`h-full w-full ${flick ? "retro-flicker" : ""}`}>
            {channel === "static" && <div className="real-static h-full w-full" />}
            {channel === "bars" && (
              <div className="grid h-full w-full grid-cols-7">
                {["#c0c0c0", "#c0c000", "#00c0c0", "#00c000", "#c000c0", "#c00000", "#0000c0"].map((c) => (
                  <span key={c} style={{ background: c }} />
                ))}
              </div>
            )}
            {channel === "pixor" && (
              <div className="grid h-full w-full place-items-center bg-pixel-yellow">
                <img src="/mascot/pixor-wave-white.webp" alt="" draggable={false} className="os-wiggle h-[80%] object-contain" />
              </div>
            )}
            {channel === "live" && (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#0d2a4a] font-mono text-white">
                <span className="real-blink text-[7px] font-bold text-red-400">● LIVE</span>
                <span className="text-[8px] font-bold">PIXORRA TV</span>
              </div>
            )}
            <span className="real-scan pointer-events-none absolute inset-0" />
          </div>
        </Screen>
      </button>
    </Draggable>
  );
}

/** The FM radio: tap to play. The needle sweeps and the speaker thumps. */
export function RealRadio({ className = "", style, size = "w-24", label = true }: Base & { label?: boolean }) {
  const [on, setOn] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  const toggle = () => {
    if (stop.current) {
      stop.current();
      stop.current = null;
      setOn(false);
    } else {
      stop.current = playRandomTune();
      setOn(true);
    }
  };
  useEffect(() => () => stop.current?.(), []);
  return (
    <Draggable className={className} style={style} onRelease={(tap) => tap && toggle()}>
      <button
        type="button"
        aria-label={on ? "Radio is playing. Tap to stop." : "Radio. Tap to play music."}
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && toggle()}
        className={`relative block ${size} cursor-[inherit] outline-none ${on ? "" : "retro-bob"}`}
      >
        <img src="/real/radio.webp" alt="" draggable={false} decoding="async" className={`w-full h-auto ${shadow} ${on ? "real-thump" : ""}`} />
        <Screen box={[54.5, 36.5, 37.5, 24]}>
          <span className={`absolute top-0 h-full w-[2px] bg-red-600/90 ${on ? "real-needle" : "left-[30%]"}`} />
        </Screen>
        <span
          className={`pointer-events-none absolute h-[2.2%] w-[1.6%] rounded-full ${on ? "bg-red-500 shadow-[0_0_6px_2px_rgba(255,60,60,0.8)]" : "bg-transparent"}`}
          style={{ left: "42.6%", top: "34.2%" }}
        />
        {on && <span className="real-notes pointer-events-none absolute -left-4 -top-5 font-hand text-xl text-ink/70">♪ ♫</span>}
        {!on && label && (
          <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-hand text-base leading-none text-ink/55">
            tap for FM
          </span>
        )}
      </button>
    </Draggable>
  );
}

const BOOT = ["> booting pixorra.exe", "> loading websites...", "> whatsapp ai: online", "> google maps: #1", "> customers: incoming ✓"];

/** The old computer: its green screen boots Pixorra on a loop. */
export function RealComputer({ className = "", style, size = "w-28" }: Base) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setN((v) => (v + 1) % (BOOT.length + 2)), 900);
    return () => window.clearInterval(id);
  }, []);
  return (
    <Draggable className={className} style={style}>
      <div className={`relative ${size} retro-bob`}>
        <img src="/real/computer.webp" alt="" draggable={false} loading="lazy" decoding="async" className={`w-full h-auto ${shadow}`} />
        <Screen box={[28.8, 9.5, 35.5, 43]} className="rounded-[3px] bg-[#071407]">
          <div className="space-y-[1px] p-[4%] font-mono text-[4.5px] leading-tight text-[#5dff7a] [text-shadow:0_0_3px_#3cff5f] sm:text-[5px]">
            {BOOT.slice(0, Math.min(n, BOOT.length)).map((l) => (
              <div key={l} className="whitespace-nowrap">{l}</div>
            ))}
            <span className="dream-caret inline-block h-[5px] w-[3px] bg-[#5dff7a] align-middle" />
          </div>
          <span className="real-scan pointer-events-none absolute inset-0" />
        </Screen>
      </div>
    </Draggable>
  );
}
