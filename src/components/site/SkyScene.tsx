// Moving clouds and a meadow for the pricing sky. Drawn in code (SVG + CSS), no image files.

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** One fluffy cloud built from overlapping puffs with soft shading underneath. */
function Cloud({ seed, className = "" }: { seed: number; className?: string }) {
  const r = rng(seed);
  const puffs = Array.from({ length: 7 }, (_, i) => {
    const x = 30 + i * 24 + r() * 10;
    const rad = 18 + r() * 20 + (i > 1 && i < 5 ? 12 : 0);
    return { x, y: 72 - rad * 0.55, rad };
  });
  const id = `cg${seed}`;
  return (
    <svg viewBox="0 0 230 100" className={className} aria-hidden>
      <defs>
        <radialGradient id={id} cx="45%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f6fbff" />
          <stop offset="100%" stopColor="#cfe6f7" />
        </radialGradient>
      </defs>
      <ellipse cx="115" cy="80" rx="95" ry="14" fill="#cfe6f7" opacity="0.9" />
      {puffs.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.rad} fill={`url(#${id})`} />
      ))}
      <rect x="22" y="70" width="186" height="14" rx="7" fill="#f3f9ff" />
    </svg>
  );
}

const CLOUDS = [
  { seed: 7, top: "4%", w: "w-40 md:w-64", d: 70, delay: 0, o: 0.95 },
  { seed: 21, top: "18%", w: "w-28 md:w-44", d: 95, delay: 40, o: 0.8 },
  { seed: 42, top: "38%", w: "w-48 md:w-72", d: 85, delay: 20, o: 0.9 },
  { seed: 63, top: "58%", w: "w-32 md:w-52", d: 110, delay: 70, o: 0.75 },
  { seed: 88, top: "10%", w: "w-24 md:w-36", d: 120, delay: 90, o: 0.7 },
];

export function SkyClouds() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {CLOUDS.map((c) => (
        <div
          key={c.seed}
          className="sky-cloud"
          style={{ top: c.top, opacity: c.o, animationDuration: `${c.d}s`, animationDelay: `-${c.delay}s` }}
        >
          <div className={c.w}>
            <Cloud seed={c.seed} className="w-full drop-shadow-[0_6px_10px_rgba(30,90,150,0.15)]" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Blades are generated once, with a fixed seed so the meadow looks the same on every load.
function blades(seed: number, count: number, minH: number, maxH: number) {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i < count; i++) {
    const x = (i / count) * 1600 + r() * 8;
    const h = minH + r() * (maxH - minH);
    const w = 5 + r() * 6;
    const lean = (r() - 0.5) * 26;
    d += `M${x.toFixed(1)} 140 Q${(x + w / 2 + lean * 0.3).toFixed(1)} ${(140 - h * 0.6).toFixed(1)} ${(x + w / 2 + lean).toFixed(1)} ${(140 - h).toFixed(1)} Q${(x + w * 0.7 + lean * 0.3).toFixed(1)} ${(140 - h * 0.55).toFixed(1)} ${(x + w).toFixed(1)} 140Z`;
  }
  return d;
}

const BACK = blades(3, 260, 30, 70);
const MID = blades(11, 300, 24, 58);
const FRONT = blades(29, 320, 16, 44);
const FLOWERS = (() => {
  const r = rng(57);
  return Array.from({ length: 26 }, () => ({
    x: r() * 1600,
    y: 108 + r() * 20,
    c: ["#ffffff", "#ffd60a", "#ff8fb8", "#ffffff"][Math.floor(r() * 4)],
  }));
})();

export function Meadow() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 md:h-32" aria-hidden>
      <svg viewBox="0 0 1600 140" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
        <path d="M0 95 Q200 55 420 88 T860 80 T1280 70 T1600 85 V140 H0Z" fill="#5fbf4a" />
        <path d="M0 110 Q260 80 560 104 T1100 96 T1600 100 V140 H0Z" fill="#4caf3c" />
        <g className="grass-sway" style={{ animationDuration: "6s" }}>
          <path d={BACK} fill="#2f8f2a" />
        </g>
        <g className="grass-sway" style={{ animationDuration: "4.5s", animationDelay: "-1s" }}>
          <path d={MID} fill="#43b03a" />
        </g>
        <g className="grass-sway" style={{ animationDuration: "3.6s", animationDelay: "-2s" }}>
          <path d={FRONT} fill="#6fd35a" />
          {FLOWERS.map((f, i) => (
            <g key={i}>
              <circle cx={f.x} cy={f.y} r={4} fill={f.c} />
              <circle cx={f.x} cy={f.y} r={1.6} fill="#f59e0b" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
