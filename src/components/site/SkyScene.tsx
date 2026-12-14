import { useEffect, useRef, useState } from "react";
// Moving clouds and a meadow for the pricing sky. Drawn in code (SVG + CSS), no image files.

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Real cloud time-lapse behind pricing ("Clouds moving in a blue sky, time-lapse", Mixkit, free licence).
 * The build copies the clip into /sky; if that copy is missing the browser falls back to Mixkit's own file.
 * It loads only when pricing is near the screen, and phones get the smaller file.
 */
const SKY_SPEED = 0.35;

/** Real grass hill along the bottom of the sky (Unsplash Licence photo, sky cut away). */
export function GrassHill({ className = "" }: { className?: string }) {
  return (
    <img
      src="/real/grass-hill.webp"
      alt=""
      aria-hidden
      draggable={false}
      loading="lazy"
      decoding="async"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full object-cover object-top md:h-36 ${className}`}
    />
  );
}

export function SkyVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<{ local: string; remote: string } | null>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const q = small ? "360" : "720";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setSrc({ local: `/sky/clouds-${q}.mp4`, remote: `https://assets.mixkit.co/videos/7016/7016-${q}.mp4` });
        io.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    v.load();
    v.playbackRate = SKY_SPEED;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) void v.play().catch(() => undefined);
  }, [src]);
  return (
    <>
      <video
        ref={ref}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover [filter:saturate(0.82)_brightness(1.1)_contrast(0.92)]"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        // The time-lapse is fast; slow it right down so the clouds drift.
        onLoadedMetadata={(e) => (e.currentTarget.playbackRate = SKY_SPEED)}
        onPlay={(e) => (e.currentTarget.playbackRate = SKY_SPEED)}
      >
        {src && <source src={src.local} type="video/mp4" />}
        {src && <source src={src.remote} type="video/mp4" />}
      </video>
      {/* soft white-blue haze over the footage */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.38)_0%,rgba(214,234,255,0.18)_35%,rgba(150,200,255,0.12)_70%,rgba(255,255,255,0.2)_100%)]"
      />
    </>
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
