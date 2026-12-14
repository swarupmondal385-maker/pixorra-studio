import { useRef, useState, type CSSProperties, type ReactNode } from "react";

let topZ = 30;

/** Lets visitors pick up a desktop item and move it around, like a window on a computer. */
export function Draggable({
  children,
  className = "",
  style,
  onPress,
  onRelease,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Called when the pointer goes down on the item. */
  onPress?: () => void;
  /** Called when it is let go; `tap` is true when it barely moved (a click, not a drag). */
  onRelease?: (tap: boolean) => void;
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
        onPress?.();
      }}
      onPointerMove={(e) => {
        const s = start.current;
        if (!s) return;
        setPos({ x: s.x + e.clientX - s.px, y: s.y + e.clientY - s.py });
      }}
      onPointerUp={(e) => {
        const s = start.current;
        const tap = !!s && Math.hypot(e.clientX - s.px, e.clientY - s.py) < 6;
        start.current = null;
        setDragging(false);
        onRelease?.(tap);
      }}
      onPointerCancel={() => {
        start.current = null;
        setDragging(false);
        onRelease?.(false);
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
