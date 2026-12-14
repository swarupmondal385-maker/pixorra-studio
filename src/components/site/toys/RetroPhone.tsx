import { useEffect, useRef, useState } from "react";
import { Draggable } from "../Draggable";
import { playRandomTune } from "./chiptune";

/** A little candy-bar phone. Press and hold it to play a random chiptune. */
export function RetroPhone({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const [playing, setPlaying] = useState(false);
  const stop = useRef<(() => void) | null>(null);

  const start = () => {
    if (stop.current) return;
    stop.current = playRandomTune();
    setPlaying(true);
  };
  const end = () => {
    stop.current?.();
    stop.current = null;
    setPlaying(false);
  };
  useEffect(() => end, []);

  return (
    <Draggable className={className} style={style} onPress={start} onRelease={end}>
      <button
        type="button"
        aria-label="Retro phone. Press and hold to play a tune."
        aria-pressed={playing}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) start();
        }}
        onKeyUp={end}
        onBlur={end}
        className="group block w-full cursor-[inherit] text-left outline-none focus-visible:ring-2 focus-visible:ring-pixel-blue"
      >
        <div className={playing ? "toy-shake" : ""}>
          {/* antenna */}
          <div className="ml-[18%] h-3 w-2.5 rounded-t-sm border-2 border-b-0 border-ink bg-[#3a3f4b]" />
          <div className="rounded-[1.1rem] border-2 border-ink bg-[linear-gradient(160deg,#5ec8ff,#2f7df6_60%,#2357c9)] p-[9%] shadow-[4px_4px_0_0_#111]">
            {/* screen */}
            <div className="rounded-md border-2 border-ink bg-[#b9e4a2] p-1 font-pixel text-[6px] leading-tight text-[#1d3b14] md:text-[7px]">
              <div className="flex justify-between">
                <span>▮▮▮</span>
                <span>12:00</span>
              </div>
              <div className="mt-1 flex h-5 items-end justify-center gap-[2px] md:h-6">
                {playing ? (
                  [0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="toy-eq w-[3px] bg-[#1d3b14]" style={{ animationDelay: `${i * 0.11}s` }} />
                  ))
                ) : (
                  <span className="pb-0.5">HOLD ME</span>
                )}
              </div>
              <div className="mt-0.5 text-center">{playing ? "♪ PLAYING" : "PIXORRA"}</div>
            </div>
            {/* keypad */}
            <div className="mt-[10%] grid grid-cols-3 gap-[5px]">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-[7px] rounded-full border border-ink ${i === 1 ? "bg-pixel-yellow" : "bg-white/90"} md:h-[9px]`}
                />
              ))}
            </div>
          </div>
        </div>
      </button>
    </Draggable>
  );
}
