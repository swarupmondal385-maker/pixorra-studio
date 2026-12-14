import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { calBookingUrl, calDataAttributes } from "@/lib/cal";
import { OSWindow } from "@/components/site/OSWindow";
import { Draggable } from "@/components/site/Draggable";
import { RetroPhone, RetroRadio, RetroThing, RetroTv } from "@/components/site/RetroItems";

/** kree8-style hero: one confident hook, two CTAs, a big video right under it. */
export function HeroKree8() {
  const video = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  // Autoplay (muted) only while the video is on screen, like kree8.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };
  const toggleMute = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) void v.play();
  };
  const fullscreen = () => {
    const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (v.requestFullscreen) void v.requestFullscreen();
    else v.webkitEnterFullscreen?.();
  };

  return (
    <section id="top" className="bg-dotgrid relative overflow-hidden">
      <MenuBar />
      <DesktopMobile />
      <Desktop />

      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-2 text-center sm:pt-6 md:px-10 md:pt-8 lg:max-w-[46rem] lg:pt-24 xl:pt-32 2xl:max-w-4xl">
        <p className="reveal">
          <span className="os-kicker">
            Built in Kolkata <span className="text-ink/25">·</span> Demo in 48 hours
          </span>
        </p>

        <h1 className="reveal mt-6 font-display text-[2.35rem] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-6xl md:text-[4.4rem]">
          The{" "}
          <span className="relative mx-[0.06em] inline-block h-[0.92em] w-[0.92em] overflow-hidden rounded-[0.24em] border-2 border-ink bg-pixel-yellow align-[-0.1em] shadow-[3px_3px_0_0_#111]">
            <img
              src="/mascot/pixor-wave-white.webp"
              alt=""
              className="absolute inset-0 m-auto h-[86%] w-[86%] object-contain"
            />
          </span>{" "}
          studio <span className="text-ink/35">for local businesses who simply</span> can’t afford
          to be ignored.
        </h1>

        <p className="reveal mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/65 md:text-xl">
          Websites, WhatsApp AI and Google visibility that turn local searches into paying
          customers. Live in 7–10 days.
        </p>

        <div className="reveal mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-5">
          <div>
            <a
              href={calBookingUrl}
              {...calDataAttributes}
              className="btn-aqua btn-lift group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-ink px-8 text-base font-bold text-ink sm:w-auto"
            >
              Book free demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="mt-2 text-xs text-ink/45">Free. A real demo site in 48 hours.</p>
          </div>
          <div>
            <a
              href="#work"
              className="btn-aqua-white btn-lift inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-ink px-8 text-base font-bold text-ink sm:w-auto"
            >
              See our work
            </a>
            <p className="mt-2 text-xs text-ink/45">Live sites for cafés, clinics, gyms.</p>
          </div>
        </div>
      </div>

      {/* Big video with a soft glow behind it */}
      <div className="reveal relative z-10 mx-auto mt-14 max-w-6xl px-3 pb-20 sm:px-5 md:mt-16 md:px-10 md:pb-28">
        <div
          aria-hidden
          className="glow-breathe pointer-events-none absolute inset-x-[8%] top-[10%] bottom-[18%] rounded-[3rem] bg-[radial-gradient(closest-side,rgba(255,79,163,0.35),transparent),radial-gradient(closest-side,rgba(34,211,238,0.35),transparent)] bg-[length:60%_100%,60%_100%] bg-[position:0%_50%,100%_50%] bg-no-repeat blur-3xl"
        />
        <div
          ref={wrap}
          className="relative overflow-hidden rounded-[1.25rem] border-2 border-ink bg-ink shadow-[8px_8px_0_0_#111] md:rounded-[1.5rem]"
        >
          <div className="flex h-9 items-center gap-1.5 border-b-2 border-ink bg-[#f4f2ec] px-3.5">
            <span className="os-dot bg-pixel-pink" />
            <span className="os-dot bg-pixel-yellow" />
            <span className="os-dot bg-pixel-green" />
            <span className="mx-auto pr-12 font-mono text-xs font-semibold text-ink/55">
              the-pixorra-story.mp4
            </span>
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="group relative block w-full"
          >
            <video
              ref={video}
              src="/videos/pixorra-promo.mp4"
              poster="/videos/pixorra-promo-poster.jpg"
              muted
              loop
              playsInline
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              className="aspect-video w-full object-cover"
            />
            {!playing && (
              <span className="absolute inset-0 grid place-items-center bg-ink/10">
                <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-ink bg-white shadow-pixel transition-transform group-hover:scale-110 md:h-20 md:w-20">
                  <Play className="ml-1 h-7 w-7 text-ink" fill="currentColor" />
                </span>
              </span>
            )}
          </button>
          <div className="flex items-center gap-2 border-t-2 border-ink bg-white px-3 py-2.5 md:px-4">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-cream"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-ink bg-cream px-4 text-sm font-bold"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              {muted ? "Tap for sound" : "Mute"}
            </button>
            <span className="ml-auto hidden text-sm font-semibold text-ink/50 sm:block">
              The Pixorra story · 1:45
            </span>
            <button
              type="button"
              onClick={fullscreen}
              aria-label="Full screen"
              className="ml-auto grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-cream sm:ml-2"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A slim, desktop-style menu bar with a live Kolkata clock. */
function MenuBar() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      });
    setNow(fmt());
    const t = window.setInterval(() => setNow(fmt()), 20_000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="relative z-20 hidden h-10 items-center gap-5 border-b border-ink/10 bg-white/70 px-6 text-[13px] text-ink/60 backdrop-blur md:flex">
      <span className="font-bold text-ink">pixorra</span>
      <span>websites</span>
      <span>whatsapp ai</span>
      <span>google maps</span>
      <span className="ml-auto inline-flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-pixel-green shadow-[0_0_0_3px_rgba(52,199,89,0.2)]" />
        taking new clients
      </span>
      <span className="tabular-nums">Kolkata {now ?? ""}</span>
    </div>
  );
}

const fl = (r: number, d: number, delay: number, pop: number) =>
  ({ "--r": `${r}deg`, "--d": `${d}s`, "--delay": `${delay}s`, "--pop": `${pop}s` }) as CSSProperties;

/** The "desktop": little windows and stickers around the headline. Visitors can drag them around. */
function Desktop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 hidden select-none lg:block" aria-hidden>
      {/* top left: Pixor */}
      <Draggable className="os-pop absolute left-[2%] top-[7%] w-32 xl:left-[5%] 2xl:w-40" style={fl(-4, 0, 0, 0.1)}>
        <div className="os-float" style={fl(-4, 7, 0, 0)}>
          <OSWindow title="pixor.png" caption="our mascot, pixor">
            <div className="grid h-24 place-items-center bg-pixel-yellow 2xl:h-32">
              <img src="/mascot/pixor-wave-white.webp" alt="" draggable={false} className="os-wiggle h-20 object-contain 2xl:h-28" />
            </div>
          </OSWindow>
        </div>
      </Draggable>

      {/* top right: name tag */}
      <Draggable className="os-pop absolute right-[2%] top-[7%] xl:right-[5%]" style={fl(6, 0, 0, 0.25)}>
        <div className="os-float w-36 overflow-hidden rounded-lg border-2 border-ink bg-white shadow-[4px_4px_0_0_#111] 2xl:w-44" style={fl(6, 8, 1, 0)}>
          <div className="bg-pixel-pink px-3 py-1.5 text-center text-white">
            <div className="text-lg font-black leading-none tracking-wide">HELLO</div>
            <div className="text-[10px] font-semibold">my name is</div>
          </div>
          <div className="px-3 py-2.5 text-center font-hand text-2xl leading-none text-ink 2xl:text-3xl">
            your café<span className="os-caret" />
          </div>
        </div>
      </Draggable>

      {/* left middle: website window */}
      <Draggable className="os-pop absolute left-[1.5%] top-[50%] w-44 xl:left-[3%] xl:w-52 2xl:w-64" style={fl(2, 0, 0, 0.4)}>
        <div className="os-float" style={fl(2, 9, 0.5, 0)}>
          <OSWindow title="kafeno-cafe.site" caption="a website that books tables">
            <div className="space-y-2 bg-[#fff7ec] p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-ink">Kafeno Café</span>
                <span className="text-[10px] font-bold text-ink/50">★ 4.9</span>
              </div>
              <div className="h-14 rounded-md border border-ink/15 bg-[linear-gradient(135deg,#ffb36b,#ff4fa3)]" />
              <div className="h-1.5 w-4/5 rounded bg-ink/15" />
              <div className="h-1.5 w-3/5 rounded bg-ink/10" />
              <div className="inline-flex h-6 items-center rounded-full border-2 border-ink bg-pixel-yellow px-2.5 text-[10px] font-bold">
                Book a table
              </div>
            </div>
          </OSWindow>
        </div>
      </Draggable>

      {/* right middle: WhatsApp chat */}
      <Draggable className="os-pop absolute right-[1.5%] top-[46%] w-48 xl:right-[3%] xl:w-56 2xl:w-64" style={fl(-3, 0, 0, 0.55)}>
        <div className="os-float" style={fl(-3, 8, 1.5, 0)}>
          <OSWindow title="whatsapp-ai.chat" caption="replies at 2 am, so you don't have to" bar="bg-[#dcf8c6]">
            <Chat />
          </OSWindow>
        </div>
      </Draggable>

      {/* folders, kaomoji and the Maps chip on wide screens */}
      <Draggable className="os-pop absolute left-[15%] top-[30%] hidden 2xl:block" style={fl(0, 0, 0, 0.7)}>
        <Folder label="leads" />
      </Draggable>
      <Draggable className="os-pop absolute right-[17%] top-[30%] hidden 2xl:block" style={fl(0, 0, 0, 0.8)}>
        <Folder label="5-star reviews" />
      </Draggable>
      <span className="os-pop absolute left-[22%] top-[14%] hidden font-mono text-lg text-ink/70 2xl:block" style={fl(-6, 0, 0, 0.9)}>
        ( ˘▽˘)っ
      </span>
      <span className="os-pop absolute right-[24%] top-[18%] hidden font-mono text-lg text-ink/70 2xl:block" style={fl(5, 0, 0, 1)}>
        ₹ ᕕ( ᐛ )ᕗ ₹
      </span>
      <Draggable className="os-pop absolute right-[7%] top-[74%] hidden xl:block" style={fl(4, 0, 0, 0.85)}>
        <MapsChip />
      </Draggable>
      <span className="os-pop absolute left-[3%] top-[41%] hidden -rotate-6 font-hand text-xl text-ink/60 xl:block" style={fl(-6, 0, 0, 1.2)}>
        psst… drag us around ↓
      </span>

      {/* retro desk objects */}
      <RetroPhone className="os-pop absolute left-[13%] top-[22%]" style={fl(-8, 0, 0, 0.5)} size="w-12 xl:w-14" />
      <RetroThing src="/retro/cat-anim.webp" className="os-pop absolute left-[2.5%] top-[27%]" style={fl(0, 0, 0, 0.6)} size="w-16 xl:w-20" float={false} />
      <RetroThing src="/retro/floppy-disk.webp" className="os-pop absolute left-[14%] top-[36%] hidden xl:block" style={fl(10, 0, 0, 0.7)} size="w-11" />
      <RetroThing src="/retro/joystick.webp" className="os-pop absolute left-[16%] top-[70%]" style={fl(-6, 0, 0, 0.8)} size="w-14" />
      <RetroThing src="/retro/wastebasket.webp" className="os-pop absolute left-[4%] top-[80%]" style={fl(0, 0, 0, 0.9)} size="w-12" />
      <RetroThing src="/retro/videocassette.webp" className="os-pop absolute left-[12%] top-[88%] hidden xl:block" style={fl(-12, 0, 0, 1)} size="w-14" />

      <RetroTv className="os-pop absolute right-[14%] top-[21%]" style={fl(6, 0, 0, 0.55)} size="w-14 xl:w-16" />
      <RetroThing src="/retro/alien-monster-anim.webp" className="os-pop absolute right-[3%] top-[27%]" style={fl(0, 0, 0, 0.65)} size="w-14 xl:w-16" float={false} />
      <RetroRadio className="os-pop absolute right-[13%] top-[35%]" style={fl(-5, 0, 0, 0.75)} size="w-14 xl:w-16" />
      <RetroThing src="/retro/desktop-computer.webp" className="os-pop absolute right-[13%] top-[64%]" style={fl(4, 0, 0, 0.85)} size="w-16" />
      <RetroThing src="/retro/rocket-anim.webp" className="os-pop absolute right-[4%] top-[86%]" style={fl(0, 0, 0, 0.95)} size="w-14" float={false} />
    </div>
  );
}

/** Phone version: a short strip of draggable desktop items above the headline. */
function DesktopMobile() {
  return (
    <div className="relative z-20 mx-auto flex h-24 max-w-sm items-center justify-between px-5 pt-3 lg:hidden">
      <RetroPhone style={fl(-8, 0, 0, 0.1)} className="os-pop" size="w-10" label={false} />
      <RetroThing src="/retro/cat-anim.webp" style={fl(0, 0, 0, 0.2)} className="os-pop" size="w-14" float={false} />
      <Draggable style={fl(-4, 0, 0, 0.3)} className="os-pop">
        <div className="w-20">
          <OSWindow title="pixor.png">
            <div className="grid h-12 place-items-center bg-pixel-yellow">
              <img src="/mascot/pixor-wave-white.webp" alt="" draggable={false} className="os-wiggle h-10 object-contain" />
            </div>
          </OSWindow>
        </div>
      </Draggable>
      <RetroTv style={fl(6, 0, 0, 0.4)} className="os-pop" size="w-12" />
      <RetroRadio style={fl(-4, 0, 0, 0.5)} className="os-pop" size="w-12" />
    </div>
  );
}

function Chat() {
  return (
    <div className="space-y-2 bg-[#efeae2] p-3 text-[11px] leading-snug">
      <div className="mr-8 rounded-lg rounded-tl-none border border-ink/10 bg-white px-2.5 py-1.5 text-ink">
        Aaj raat 4 logon ka table milega?
      </div>
      <div className="ml-8 rounded-lg rounded-tr-none border border-ink/10 bg-[#d9fdd3] px-2.5 py-1.5 text-ink">
        Haan ji! 8 baje confirmed ✅
      </div>
      <div className="os-typing inline-flex gap-1 rounded-lg rounded-tl-none border border-ink/10 bg-white px-2.5 py-2">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function MapsChip({ small = false }: { small?: boolean }) {
  return (
    <div
      className={`os-float flex items-center gap-2 rounded-full border-2 border-ink bg-white font-bold shadow-[3px_3px_0_0_#111] ${small ? "px-2 py-1 text-[10px]" : "px-3 py-1.5 text-xs"}`}
      style={fl(4, 6, 0.3, 0)}
    >
      <span className="os-bounce grid h-5 w-5 place-items-center rounded-full bg-[#ea4335] text-[10px] text-white">●</span>
      #1 on Maps nearby
    </div>
  );
}

function Folder({ label }: { label: string }) {
  return (
    <div className="flex w-20 flex-col items-center gap-1">
      <div className="relative h-12 w-16">
        <div className="absolute left-0 top-0 h-3 w-7 rounded-t-[4px] border-2 border-b-0 border-ink bg-[#7cc7f5]" />
        <div className="absolute inset-x-0 bottom-0 top-2 rounded-[4px] border-2 border-ink bg-[linear-gradient(180deg,#a9dcfb,#5bb6ee)] shadow-[3px_3px_0_0_#111]" />
      </div>
      <span className="rounded bg-white/80 px-1 text-[11px] font-semibold text-ink/70">{label}</span>
    </div>
  );
}
