import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Draggable } from "./Draggable";
import { playRandomTune, playStatic } from "./toys/chiptune";

// Small retro desktop objects. Images are Microsoft's Fluent Emoji (3D and animated), MIT licence.
// See ASSETS.md for the full list.

type Base = { className?: string; style?: CSSProperties; size?: string };

/** A plain draggable object, optionally animated. */
export function RetroThing({ src, className = "", style, size = "w-14", float = true }: Base & { src: string; float?: boolean }) {
  return (
    <Draggable className={className} style={style}>
      <img
        src={src}
        alt=""
        draggable={false}
        loading="lazy"
        decoding="async"
        className={`${size} h-auto drop-shadow-[0_6px_8px_rgba(17,17,17,0.18)] ${float ? "retro-bob" : ""}`}
      />
    </Draggable>
  );
}

/** The mobile phone: press and hold for a random little tune. */
export function RetroPhone({ className = "", style, size = "w-14", label = true }: Base & { label?: boolean }) {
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
        aria-label="Mobile phone. Press and hold to play a tune."
        aria-pressed={on}
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && start()}
        onKeyUp={end}
        onBlur={end}
        className="relative block cursor-[inherit] outline-none"
      >
        {on && (
          <img src="/retro/musical-notes-anim.webp" alt="" className="pointer-events-none absolute -right-6 -top-8 w-10" />
        )}
        <img
          src="/retro/mobile-phone.webp"
          alt=""
          draggable={false}
          className={`${size} h-auto drop-shadow-[0_6px_8px_rgba(17,17,17,0.18)] ${on ? "retro-ring" : "retro-bob"}`}
        />
        {label && (
          <span className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-hand text-base leading-none text-ink/55">
            hold me ♪
          </span>
        )}
      </button>
    </Draggable>
  );
}

/** The FM radio: tap to switch the music on or off. */
export function RetroRadio({ className = "", style, size = "w-16" }: Base) {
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
        className="relative block cursor-[inherit] outline-none"
      >
        {on && (
          <img src="/retro/musical-notes-anim.webp" alt="" className="pointer-events-none absolute -left-5 -top-8 w-10" />
        )}
        <img
          src="/retro/radio.webp"
          alt=""
          draggable={false}
          className={`${size} h-auto drop-shadow-[0_6px_8px_rgba(17,17,17,0.18)] ${on ? "retro-ring" : "retro-bob"}`}
        />
      </button>
    </Draggable>
  );
}

/** The old TV: tap it and it flickers like changing the channel. */
export function RetroTv({ className = "", style, size = "w-16" }: Base) {
  const [flick, setFlick] = useState(0);
  const tap = () => {
    setFlick((f) => f + 1);
    playStatic(0.45);
  };
  return (
    <Draggable className={className} style={style} onRelease={(t) => t && tap()}>
      <button
        type="button"
        aria-label="Old TV. Tap to change the channel."
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && tap()}
        className="block cursor-[inherit] outline-none"
      >
        <img
          key={flick}
          src="/retro/television.webp"
          alt=""
          draggable={false}
          className={`${size} h-auto drop-shadow-[0_6px_8px_rgba(17,17,17,0.18)] ${flick ? "retro-flicker" : "retro-bob"}`}
        />
      </button>
    </Draggable>
  );
}
