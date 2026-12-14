import { useEffect, useRef, useState } from "react";
import { Draggable } from "../Draggable";
import { PixorSprite } from "./PixorSprite";
import { playLevelUp, playStatic } from "./chiptune";

type Phase = "idle" | "off" | "static" | "boot" | "bars";

const BOOT_LINES = ["PIXORRA BIOS v2.6", "RAM ........... OK", "WEBSITES ...... OK", "WHATSAPP AI ... OK", "GOOGLE MAPS ... OK", "BOOTING ▮"];

function Static() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const c = cv?.getContext("2d");
    if (!cv || !c) return;
    const img = c.createImageData(cv.width, cv.height);
    let raf = 0;
    const draw = () => {
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      c.putImageData(img, 0, 0);
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} width={80} height={60} className="h-full w-full [image-rendering:pixelated]" />;
}

/** An old metal TV. Tap it and it reboots, the old way. */
export function CrtTv({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [lines, setLines] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const reboot = () => {
    if (phase !== "idle") return;
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    setPhase("off");
    at(380, () => {
      setPhase("static");
      playStatic(0.75);
    });
    at(1150, () => {
      setPhase("boot");
      setLines(0);
    });
    BOOT_LINES.forEach((_, i) => at(1250 + i * 260, () => setLines(i + 1)));
    at(1250 + BOOT_LINES.length * 260 + 250, () => setPhase("bars"));
    at(1250 + BOOT_LINES.length * 260 + 850, () => {
      setPhase("idle");
      playLevelUp();
    });
  };

  return (
    <Draggable className={className} style={style} onRelease={(tap) => tap && reboot()}>
      <button
        type="button"
        aria-label="Old TV. Tap to reboot it."
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && reboot()}
        className="block w-full cursor-[inherit] text-left outline-none focus-visible:ring-2 focus-visible:ring-pixel-blue"
      >
        {/* antenna */}
        <div className="relative mx-auto h-7 w-1/2">
          <span className="absolute bottom-0 left-1/2 h-8 w-[3px] origin-bottom -translate-x-1/2 -rotate-[28deg] rounded bg-ink" />
          <span className="absolute bottom-0 left-1/2 h-8 w-[3px] origin-bottom -translate-x-1/2 rotate-[24deg] rounded bg-ink" />
          <span className="absolute -bottom-1 left-1/2 h-3 w-8 -translate-x-1/2 rounded-t-full border-2 border-ink bg-[#9aa3ae]" />
        </div>
        <div className="flex gap-[5%] rounded-2xl border-2 border-ink bg-[linear-gradient(160deg,#e9edf2,#b8c0ca_55%,#8f98a5)] p-[6%] shadow-[5px_5px_0_0_#111]">
          {/* screen */}
          <div className="relative aspect-[4/3] flex-1 overflow-hidden rounded-[18%/22%] border-[3px] border-ink bg-[#0f1a2e]">
            {phase === "idle" && (
              <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_50%_40%,#2b4a8a,#0f1a2e_75%)]">
                <PixorSprite running={false} className="h-[62%] w-auto drop-shadow-[0_0_6px_rgba(120,180,255,0.6)]" />
              </div>
            )}
            {phase === "off" && <div className="tv-off absolute inset-0 bg-white" />}
            {phase === "static" && <Static />}
            {phase === "boot" && (
              <div className="h-full bg-black p-[7%] font-mono text-[7px] leading-[1.35] text-[#62ff8a] md:text-[8px]">
                {BOOT_LINES.slice(0, lines).map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>
            )}
            {phase === "bars" && (
              <div className="flex h-full">
                {["#ffffff", "#ffd60a", "#22d3ee", "#3ddc84", "#ff4dd8", "#ff4d4d", "#3b82f6"].map((c) => (
                  <span key={c} className="flex-1" style={{ background: c }} />
                ))}
              </div>
            )}
            <div className="tv-scan pointer-events-none absolute inset-0" />
            <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_14px_rgba(0,0,0,0.6)]" />
          </div>
          {/* knobs and speaker */}
          <div className="flex w-[18%] flex-col items-center gap-2 pt-1">
            <span className={`aspect-square w-full rounded-full border-2 border-ink bg-[#4a5260] ${phase !== "idle" ? "toy-spin" : ""}`}>
              <span className="mx-auto block h-1/2 w-[3px] bg-white" />
            </span>
            <span className="aspect-square w-4/5 rounded-full border-2 border-ink bg-[#4a5260]" />
            <span className="mt-1 grid w-full gap-[3px]">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="h-[2px] rounded bg-ink/60" />
              ))}
            </span>
            <span className={`mt-auto h-1.5 w-1.5 rounded-full ${phase === "idle" ? "bg-[#3ddc84]" : "bg-[#ff4d4d]"}`} />
          </div>
        </div>
        <div className="flex justify-between px-[14%]">
          <span className="h-2.5 w-2 rounded-b border-2 border-t-0 border-ink bg-[#6b7480]" />
          <span className="h-2.5 w-2 rounded-b border-2 border-t-0 border-ink bg-[#6b7480]" />
        </div>
      </button>
    </Draggable>
  );
}
