import { useRef, useState, type CSSProperties, type ReactNode } from "react";

let topZ = 30;

/** Lets visitors pick up a desktop item and move it around, like a window on a computer. */
export function Draggable({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [z, setZ] = useState<number | undefined>(undefined);
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ px: number; py: number; x: number; y: number } | null>(null);

  return (
    <div
      className={`pointer-events-auto touch-none select-none ${dragging ? "cursor-grabbing" : "cursor-grab"} ${className}`}
      style={{ ...style, zIndex: z ?? (style?.zIndex as number | undefined) }}
      onPointerDown={(e) => {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        start.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y };
        setDragging(true);
        setZ(++topZ);
      }}
      onPointerMove={(e) => {
        const s = start.current;
        if (!s) return;
        setPos({ x: s.x + e.clientX - s.px, y: s.y + e.clientY - s.py });
      }}
      onPointerUp={() => {
        start.current = null;
        setDragging(false);
      }}
      onPointerCancel={() => {
        start.current = null;
        setDragging(false);
      }}
    >
      <div
        style={{
          transform: `translate(${pos.x}px, ${pos.y}px) ${dragging ? "scale(1.04) rotate(-1deg)" : ""}`,
          transition: dragging ? "none" : "transform 0.25s cubic-bezier(0.3,1.4,0.5,1)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
