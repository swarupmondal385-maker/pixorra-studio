import { useEffect, useRef, useState } from "react";
import { Draggable } from "../Draggable";
import { playDrop, playLevelUp } from "./chiptune";

type Px = [number, number, string];
const LEAF = "#3ddc84";
const DARK = "#1f9d55";

function plant(stage: number): Px[] {
  const px: Px[] = [];
  const h = [1, 3, 5, 7, 9][stage];
  for (let i = 0; i < h; i++) px.push([7, 13 - i, DARK]);
  if (stage >= 1) px.push([6, 12, LEAF], [8, 11, LEAF]);
  if (stage >= 2) px.push([5, 11, LEAF], [6, 11, LEAF], [9, 10, LEAF], [8, 10, LEAF]);
  if (stage >= 3) px.push([4, 9, LEAF], [5, 9, LEAF], [6, 9, LEAF], [9, 8, LEAF], [10, 8, LEAF], [8, 8, LEAF]);
  if (stage >= 4)
    px.push(
      [7, 3, "#ff4d8d"], [6, 4, "#ff4d8d"], [8, 4, "#ff4d8d"], [7, 5, "#ff4d8d"], [7, 4, "#ffd60a"],
      [5, 6, LEAF], [9, 6, LEAF],
    );
  return px;
}

/** A tiny potted sapling. Tap to water it and watch it grow. */
export function GrowPlant({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  const [stage, setStage] = useState(0);
  const [drop, setDrop] = useState(0);
  const t = useRef<number | null>(null);
  useEffect(() => () => {
    if (t.current) clearTimeout(t.current);
  }, []);

  const water = () => {
    if (stage >= 4) {
      setStage(0);
      return;
    }
    setDrop((d) => d + 1);
    playDrop();
    if (t.current) clearTimeout(t.current);
    t.current = window.setTimeout(() => {
      setStage((s) => {
        const n = Math.min(4, s + 1);
        if (n === 4) playLevelUp();
        return n;
      });
    }, 380);
  };

  return (
    <Draggable className={className} style={style} onRelease={(tap) => tap && water()}>
      <button
        type="button"
        aria-label={stage >= 4 ? "The plant is fully grown. Tap to plant again." : "A small plant. Tap to water it."}
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && water()}
        className="relative block w-full cursor-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-pixel-blue"
      >
        {drop > 0 && stage < 4 && <span key={drop} className="plant-drop absolute left-1/2 top-0 h-2.5 w-2 -translate-x-1/2 rounded-full bg-[#22d3ee]" />}
        {stage >= 4 && <span className="absolute -top-2 left-1/2 -translate-x-1/2 animate-bounce text-sm">✨</span>}
        <svg viewBox="0 0 16 20" shapeRendering="crispEdges" className="w-full" aria-hidden>
          <g className={stage >= 4 ? "plant-sway" : ""} style={{ transformOrigin: "50% 70%" }}>
            {plant(stage).map(([x, y, c], i) => (
              <rect key={i} x={x} y={y} width={1.02} height={1.02} fill={c} />
            ))}
          </g>
          {/* pot */}
          <rect x={3} y={14} width={10} height={2} fill="#111" />
          <rect x={4} y={14.5} width={8} height={1} fill="#ff8a5c" />
          <rect x={4} y={16} width={8} height={4} fill="#111" />
          <rect x={5} y={16} width={6} height={3} fill="#e86a3a" />
          <rect x={6} y={17} width={1} height={1} fill="#ffd60a" />
          <rect x={9} y={17} width={1} height={1} fill="#ffd60a" />
        </svg>
      </button>
    </Draggable>
  );
}
