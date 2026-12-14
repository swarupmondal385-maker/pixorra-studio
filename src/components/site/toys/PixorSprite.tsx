// Pixor as a tiny pixel-art runner, drawn in code from Pixorra's own mascot
// (rainbow pixel head, white face, white body, rainbow tail). Two frames make the run cycle.

const INK = "#111111";
const RAINBOW = ["#ff4d6d", "#ff9f1c", "#ffd60a", "#3ddc84", "#22d3ee", "#3b82f6", "#a855f7"];

type Px = [number, number, string];

function head(): Px[] {
  const px: Px[] = [
    [5, 0, "#ff9f1c"],
    [6, 0, "#ff9f1c"],
    [9, 0, "#3ddc84"],
    [10, 0, "#3ddc84"],
  ];
  for (let x = 1; x <= 14; x++) {
    for (let y = 1; y <= 12; y++) {
      if (x === 1 || x === 14 || y === 1 || y === 12) px.push([x, y, INK]);
      else if (x <= 3 || x >= 12 || y <= 3 || y >= 10)
        px.push([x, y, RAINBOW[Math.min(6, Math.floor(((x - 2 + (y - 2)) / 20) * 7))]]);
      else px.push([x, y, "#ffffff"]);
    }
  }
  // eyes with a highlight, cheeks, smile
  for (const [x, y] of [
    [5, 5], [6, 5], [5, 6], [6, 6],
    [9, 5], [10, 5], [9, 6], [10, 6],
  ]) px.push([x, y, "#2b1b4b"]);
  px.push([5, 5, "#ffffff"], [9, 5, "#ffffff"]);
  px.push([4, 8, "#ffb3c8"], [11, 8, "#ffb3c8"]);
  px.push([7, 8, "#ff4d8d"], [8, 8, "#ff4d8d"], [6, 7, "#2b1b4b"], [9, 7, "#2b1b4b"]);
  return px;
}

function body(): Px[] {
  const px: Px[] = [];
  for (let x = 4; x <= 11; x++) {
    for (let y = 13; y <= 16; y++) {
      if (x === 4 || x === 11 || y === 16) px.push([x, y, INK]);
      else px.push([x, y, "#ffffff"]);
    }
  }
  px.push([7, 14, "#ff4d8d"], [8, 14, "#3b82f6"], [7, 15, "#ffd60a"], [8, 15, "#3ddc84"]);
  return px;
}

const FRAME_A: Px[] = [
  // legs apart, arms swinging, tail low
  [5, 17, INK], [4, 18, INK], [3, 18, INK],
  [10, 17, INK], [11, 18, INK], [12, 18, INK],
  [12, 14, INK], [13, 13, INK],
  [3, 14, INK],
  [2, 15, "#a855f7"], [1, 15, "#3b82f6"], [1, 14, "#3ddc84"], [0, 14, "#ffd60a"],
];
const FRAME_B: Px[] = [
  // legs together, arms switched, tail up
  [7, 17, INK], [7, 18, INK], [6, 18, INK],
  [9, 17, INK], [9, 18, INK], [10, 18, INK],
  [12, 15, INK],
  [3, 13, INK], [2, 13, INK],
  [3, 15, "#a855f7"], [2, 14, "#3b82f6"], [1, 13, "#3ddc84"], [1, 12, "#ffd60a"],
];

const BASE = [...head(), ...body()];

function Rects({ px }: { px: Px[] }) {
  return (
    <>
      {px.map(([x, y, c], i) => (
        <rect key={i} x={x} y={y} width={1.02} height={1.02} fill={c} />
      ))}
    </>
  );
}

export function PixorSprite({ className = "", running = true }: { className?: string; running?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 19"
      shapeRendering="crispEdges"
      className={`${running ? "pixor-run" : ""} ${className}`}
      aria-hidden
    >
      <g className="pixor-run-body">
        <Rects px={BASE} />
      </g>
      <g className="pixor-frame-a">
        <Rects px={FRAME_A} />
      </g>
      <g className="pixor-frame-b">
        <Rects px={FRAME_B} />
      </g>
    </svg>
  );
}
