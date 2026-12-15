import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, MessageCircle, Settings2 } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { SiteShell } from "@/components/site/SiteShell";
import { FooterKree8 } from "@/components/site/FooterKree8";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { calBookingUrl, calDataAttributes } from "@/lib/cal";
import { BIZ, Slider, inr, type Biz, type BizType, type GameResult } from "@/components/playground/shared";
import { RushHour } from "@/components/playground/RushHour";
import { MapsRace } from "@/components/playground/MapsRace";
import { CustomerChoice } from "@/components/playground/CustomerChoice";
import { FiveSecond } from "@/components/playground/FiveSecond";

export const Route = createFileRoute("/playground")({
  component: PlaygroundPage,
  head: () => ({
    meta: [
      { title: "Playground | Is your business leaking money? | Pixorra Studio" },
      {
        name: "description",
        content:
          "4 tiny games for local business owners: survive a WhatsApp rush hour, race rivals on Google Maps, pick a shop as a customer and give websites the 5-second test. Get your business score out of 1000.",
      },
      { property: "og:title", content: "Pixorra Playground: get your business score" },
    ],
  }),
});

type GameId = "rush" | "maps" | "choice" | "blink";
const GAMES: { id: GameId; title: string; file: string; icon: string; tile: string; badge: string }[] = [
  { id: "rush", title: "Rush Hour", file: "rush-hour.exe", icon: "💬", tile: "bg-[#34c759]", badge: "Speed demon" },
  { id: "maps", title: "Maps Race", file: "maps-race.app", icon: "📍", tile: "bg-[#ff2d55]", badge: "Map climber" },
  { id: "choice", title: "Be the Customer", file: "be-the-customer.swipe", icon: "🛒", tile: "bg-[#af52de]", badge: "Mind reader" },
  { id: "blink", title: "5-Second Test", file: "blink-test.mov", icon: "👀", tile: "bg-[#007aff]", badge: "Sharp eyes" },
];

const RANKS = [
  { min: 0, name: "Hidden gem", tag: "Great business. Nobody can find it yet." },
  { min: 300, name: "Street favourite", tag: "Locals love you. Google doesn't know yet." },
  { min: 550, name: "Neighbourhood hero", tag: "Close. A few fixes and you lead the area." },
  { min: 780, name: "City legend", tag: "You're ahead. Now make it run on autopilot." },
];
const rankFor = (p: number) => [...RANKS].reverse().find((r) => p >= r.min)!;

function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        dur: 1.6 + Math.random() * 1.4,
        color: ["#ff4fa3", "#ffcc00", "#34c759", "#007aff", "#af52de", "#ff9500"][i % 6],
        rot: Math.random() * 360,
      })),
    [],
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {bits.map((b, i) => (
        <span
          key={i}
          className="confetti-bit absolute top-0 h-3 w-2 rounded-sm"
          style={{ left: `${b.left}%`, background: b.color, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s`, transform: `rotate(${b.rot}deg)` }}
        />
      ))}
    </div>
  );
}

function useCountUp(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.max(0, Math.min(1, (t - start) / 900));
      setV(Math.round(a + (target - a) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

/** Window chrome in the site's desktop style. */
function Win({ title, bar = "bg-[#f4f2ec]", children, className = "" }: { title: string; bar?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[1.4rem] border-2 border-ink bg-white shadow-[7px_7px_0_0_#111] ${className}`}>
      <div className={`flex h-9 items-center gap-1.5 border-b-2 border-ink px-3.5 ${bar}`}>
        <span className="os-dot bg-pixel-pink" />
        <span className="os-dot bg-pixel-yellow" />
        <span className="os-dot bg-pixel-green" />
        <span className="mx-auto truncate pr-12 font-mono text-xs font-semibold text-ink/55">{title}</span>
      </div>
      {children}
    </div>
  );
}

/* ---------------- Step 0: who are you ---------------- */
function Setup({ onGo }: { onGo: (b: Biz) => void }) {
  const [type, setType] = useState<BizType>("cafe");
  const [bill, setBill] = useState(BIZ.cafe.bill);
  const [daily, setDaily] = useState(20);
  return (
    <div className="p-5 md:p-8">
      <p className="font-display text-2xl font-bold leading-tight md:text-3xl">First, what do you run? 👋</p>
      <p className="mt-1 text-ink/60">The games use your own numbers, so the result is about you, not some random shop.</p>
      <div className="mt-5 grid grid-cols-3 gap-2.5 md:grid-cols-6">
        {(Object.keys(BIZ) as BizType[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setType(k);
              setBill(BIZ[k].bill);
            }}
            className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-center transition-all ${
              type === k ? "border-ink bg-pixel-yellow shadow-pixel" : "border-ink/15 bg-white hover:border-ink/40"
            }`}
          >
            <span className="text-2xl">{BIZ[k].emoji}</span>
            <span className="text-[11px] font-bold leading-tight md:text-xs">{BIZ[k].label}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Slider label={BIZ[type].billLabel} value={bill} set={setBill} min={100} max={10000} step={100} fmt={inr} />
        <Slider label="Enquiries on a normal day" value={daily} set={setDaily} min={2} max={150} step={1} fmt={(n) => `${n}`} />
      </div>
      <button
        type="button"
        onClick={() => onGo({ type, bill, daily })}
        className="btn-lift mt-7 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-7 py-3.5 font-bold text-white shadow-pixel"
      >
        Start playing <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-3 font-mono text-[11px] text-ink/45">nothing is saved or sent. it stays on your phone.</p>
    </div>
  );
}

/* ---------------- Report card ---------------- */
function ReportCard({ results, pts, biz }: { results: Partial<Record<GameId, GameResult>>; pts: number; biz: Biz }) {
  const grade = (v: number) => (v >= 80 ? "A" : v >= 60 ? "B" : v >= 40 ? "C" : "D");
  const leak = results.rush?.leak;
  const pick =
    pts < 550
      ? { name: "Growth Max", price: "₹29,999", why: "You have gaps in more than one place. Max wires up the website, Maps, WhatsApp AI, automations and booking together." }
      : { name: "Growth", price: "₹19,999", why: "Your base is solid. A sharp website, Maps setup and WhatsApp AI close the gaps that are left." };
  return (
    <Win title={`${BIZ[biz.type].place.replace(/ /g, "-")}-report-card.pdf`} bar="bg-[#fffbe0]" className="pg-card-in mt-8">
      <div className="p-5 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">Your business report card</p>
            <p className="mt-1 font-display text-3xl font-bold leading-none md:text-4xl">
              {pts}
              <span className="text-lg text-ink/40"> / 1000 · {rankFor(pts).name}</span>
            </p>
          </div>
          {leak !== undefined && leak > 0 && (
            <div className="rounded-2xl border-2 border-ink bg-ink px-4 py-3 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">Rough monthly leak</p>
              <p className="font-display text-2xl font-bold text-[#ff4fa3]">{inr(leak)}</p>
            </div>
          )}
        </div>

        <ul className="mt-6 divide-y-2 divide-dashed divide-ink/10 border-y-2 border-dashed border-ink/10">
          {GAMES.filter((g) => results[g.id]).map((g) => {
            const r = results[g.id]!;
            return (
              <li key={g.id} className="grid gap-2 py-4 md:grid-cols-[12rem_1fr_1fr] md:items-center md:gap-5">
                <span className="flex items-center gap-3">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink font-display text-lg font-bold ${r.score >= 60 ? "bg-[#d9fdd3]" : "bg-[#ffe3f0]"}`}>
                    {grade(r.score)}
                  </span>
                  <span className="font-bold">{g.title}</span>
                </span>
                <span className="text-sm text-ink/70">
                  <span className="font-bold text-[#ff2d55]">Losing: </span>
                  {r.lose}
                </span>
                <span className="text-sm text-ink/70">
                  <span className="font-bold text-[#1f9d3c]">Fix: </span>
                  {r.fix}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 grid gap-5 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div className="rounded-[1.25rem] border-2 border-ink bg-pixel-yellow p-5 shadow-pixel">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">Our pick for you</p>
            <p className="mt-2 font-display text-3xl font-bold leading-none">{pick.name}</p>
            <p className="mt-1 font-display text-lg font-bold text-ink/70">{pick.price} one-time</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">{pick.why}</p>
          </div>
          <div>
            <a
              href={calBookingUrl}
              {...calDataAttributes}
              className="btn-lift flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink py-3.5 font-bold text-white shadow-pixel"
            >
              Fix my leaks: free demo <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-2 text-center text-xs font-semibold text-ink/55">A real demo website in 48 hours. Pay only if you love it.</p>
            {leak !== undefined && leak > 0 && (
              <p className="mt-3 text-center font-mono text-[11px] text-ink/45">
                leak = your {biz.daily} enquiries a day × the share left waiting × 1 in 5 who'd buy × {inr(biz.bill)} × 30 days. rough, but yours.
              </p>
            )}
          </div>
        </div>
      </div>
    </Win>
  );
}

function PlaygroundPage() {
  useReveal();
  const [biz, setBiz] = useState<Biz | null>(null);
  const [game, setGame] = useState<GameId>("rush");
  const [results, setResults] = useState<Partial<Record<GameId, GameResult>>>({});
  const doneCount = Object.keys(results).length;
  const allDone = doneCount === GAMES.length;
  const pts = Math.round(GAMES.reduce((s, g) => s + (results[g.id]?.score ?? 0), 0) * 2.5);
  const shown = useCountUp(pts);
  const rank = rankFor(pts);
  const [best, setBest] = useState(0);
  useEffect(() => {
    setBest(Number(localStorage.getItem("pg-best") || 0));
  }, []);
  useEffect(() => {
    if (allDone && pts > best) {
      localStorage.setItem("pg-best", String(pts));
      setBest(pts);
    }
  }, [allDone, pts, best]);

  const done = useMemo(
    () =>
      Object.fromEntries(GAMES.map((g) => [g.id, (r: GameResult) => setResults((x) => ({ ...x, [g.id]: r }))])) as Record<
        GameId,
        (r: GameResult) => void
      >,
    [],
  );
  const active = GAMES.find((g) => g.id === game)!;
  const open = (id: GameId) => {
    setGame(id);
    requestAnimationFrame(() => document.getElementById("game")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const nextGame = GAMES.find((g) => !results[g.id] && g.id !== game);

  const summary = GAMES.map((g) => results[g.id]?.summary).filter(Boolean).join(", ");
  const waText = `Hi Pixorra! I played the Playground for my ${biz ? BIZ[biz.type].place : "business"}. My business score is ${pts}/1000 (${rank.name})${
    summary ? `: ${summary}` : ""
  }${results.rush?.leak ? `. Rough leak: ${inr(results.rush.leak)} a month` : ""}. Can you help me fix it?`;

  return (
    <SiteShell>
      <main className="relative text-ink">
        <section className="bg-dotgrid relative overflow-hidden pb-16 md:pb-24">
          {/* desktop toys */}
          <span aria-hidden className="pointer-events-none absolute right-[5%] top-20 hidden rotate-6 rounded-md border-2 border-ink bg-[#fff59d] px-3 py-2 font-hand text-lg leading-tight shadow-[3px_3px_0_0_#111] xl:block">
            be honest.
            <br />
            the score only helps you :)
          </span>
          <span aria-hidden className="pointer-events-none absolute left-[2%] top-[19rem] hidden -rotate-6 font-mono text-lg text-ink/50 2xl:block">
            ( •̀ ω •́ )✧
          </span>

          <div className="mx-auto max-w-5xl px-5 pt-10 sm:pt-14 md:px-10 md:pt-20">
            <p className="reveal">
              <span className="os-kicker">Playground</span>
            </p>
            <h1 className="reveal mt-5 max-w-4xl font-display text-[2.3rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl md:text-[4rem]">
              Is your business leaking money? <span className="text-ink/35">4 tiny games will tell you.</span>
            </h1>
            <p className="reveal mt-4 max-w-2xl text-lg text-ink/60">
              Survive a WhatsApp rush, race the shop next door on Maps, play the customer and give websites the
              5-second test. About 3 minutes. One honest score.
            </p>

            {!biz ? (
              <Win title="start.exe" bar="bg-[#ffe3f0]" className="mt-8">
                <Setup
                  onGo={(b) => {
                    setBiz(b);
                    requestAnimationFrame(() => document.getElementById("hud")?.scrollIntoView({ behavior: "smooth", block: "start" }));
                  }}
                />
              </Win>
            ) : (
              <>
                {/* Score HUD */}
                <div id="hud" className="mt-8 grid scroll-mt-24 gap-3 md:grid-cols-[1.15fr_1fr]">
                  <div className="relative overflow-hidden rounded-[1.5rem] border-2 border-ink bg-ink p-5 text-white shadow-pixel">
                    <div aria-hidden className="pg-scan pointer-events-none absolute inset-0" />
                    <div className="relative flex items-center justify-between gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">Business score</p>
                      <button
                        type="button"
                        onClick={() => {
                          setBiz(null);
                          setResults({});
                          setGame("rush");
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-white/25 px-2.5 py-1 font-mono text-[10px] text-white/60 hover:text-white"
                      >
                        <Settings2 className="h-3 w-3" /> {BIZ[biz.type].emoji} {inr(biz.bill)} · {biz.daily}/day
                      </button>
                    </div>
                    <div className="relative mt-1 flex items-end gap-3">
                      <span key={pts} className="pg-bump font-display text-6xl font-bold tabular-nums leading-none text-[#ffcc00]">
                        {shown}
                      </span>
                      <span className="pb-1 font-mono text-sm text-white/50">/ 1000</span>
                    </div>
                    <p className="relative mt-2 font-display text-lg font-bold">{doneCount ? rank.name : "Press play on any game"}</p>
                    <p className="relative text-sm text-white/60">{doneCount ? rank.tag : "Each game is worth 250. Can you reach City legend?"}</p>
                    {best > 0 && <p className="relative mt-2 font-mono text-[11px] text-white/45">your best: {best}</p>}
                  </div>

                  {/* app icons */}
                  <div className="rounded-[1.5rem] border-2 border-ink bg-white p-4 shadow-pixel">
                    <div className="flex items-center justify-between text-sm font-bold">
                      <span>{allDone ? "All 4 done! 🏆" : `${doneCount} of 4 played`}</span>
                      <span className="font-mono text-xs text-ink/45">tap an app</span>
                    </div>
                    <div role="tablist" className="mt-3 grid grid-cols-4 gap-2">
                      {GAMES.map((g) => {
                        const on = game === g.id;
                        const won = !!results[g.id];
                        return (
                          <button
                            key={g.id}
                            type="button"
                            role="tab"
                            aria-selected={on}
                            onClick={() => open(g.id)}
                            className="group relative flex flex-col items-center gap-1.5 text-center"
                          >
                            <span
                              className={`grid h-14 w-14 place-items-center rounded-[1.1rem] border-2 text-2xl transition-all md:h-16 md:w-16 md:text-3xl ${g.tile} ${
                                on ? "-translate-y-1 border-ink shadow-[3px_3px_0_0_#111]" : "border-transparent opacity-75 group-hover:-translate-y-0.5 group-hover:opacity-100"
                              }`}
                            >
                              {g.icon}
                            </span>
                            <span className={`text-[10.5px] font-bold leading-tight md:text-xs ${on ? "text-ink" : "text-ink/55"}`}>{g.title}</span>
                            {won && (
                              <span className="absolute -top-1 right-0 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-[#34c759] text-white">
                                <Check className="h-3 w-3" strokeWidth={3} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-ink/10">
                      <div
                        className="h-full rounded-full bg-[linear-gradient(90deg,#ff4fa3,#ffcc00,#34c759)] transition-all duration-700"
                        style={{ width: `${(doneCount / GAMES.length) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Active game window */}
                <div id="game" className="scroll-mt-24" />
                <Win title={active.file} className="relative mt-6">
                  {allDone && <Confetti />}
                  <div key={game} className="step-swap relative p-5 md:p-8">
                    {game === "rush" && <RushHour biz={biz} onDone={done.rush} />}
                    {game === "maps" && <MapsRace biz={biz} onDone={done.maps} />}
                    {game === "choice" && <CustomerChoice biz={biz} onDone={done.choice} />}
                    {game === "blink" && <FiveSecond biz={biz} onDone={done.blink} />}
                  </div>
                  {results[game] && (
                    <div className="relative flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/10 px-5 py-4 md:px-8">
                      <span className="pg-badge-in text-sm font-bold text-[#1f9d3c]">
                        +{Math.round(results[game]!.score * 2.5)} points · "{active.badge}" badge 🎉
                      </span>
                      {nextGame ? (
                        <button
                          type="button"
                          onClick={() => open(nextGame.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-4 py-2 text-sm font-bold text-white"
                        >
                          Next: {nextGame.title} <ArrowRight className="h-4 w-4" />
                        </button>
                      ) : (
                        allDone && (
                          <a href="#report" className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-pixel-yellow px-4 py-2 text-sm font-bold">
                            See my report card <ArrowRight className="h-4 w-4" />
                          </a>
                        )
                      )}
                    </div>
                  )}
                </Win>

                <div id="report">
                  {doneCount >= 2 ? (
                    <ReportCard results={results} pts={pts} biz={biz} />
                  ) : (
                    <p className="mt-6 text-center font-mono text-xs text-ink/45">play {2 - doneCount} more to unlock your report card ✦</p>
                  )}
                </div>

                <div className="mt-6 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center">
                  <a
                    href={`https://wa.me/918927840261?text=${encodeURIComponent(waText)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-lift inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-ink bg-white px-6 font-bold shadow-pixel"
                  >
                    <MessageCircle className="h-4 w-4 text-[#34c759]" /> Send my score on WhatsApp
                  </a>
                  <a
                    href={calBookingUrl}
                    {...calDataAttributes}
                    className="btn-lift inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-ink bg-yellow-cta px-6 font-bold shadow-pixel"
                  >
                    Book free demo <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </>
            )}

            <p className="mt-8 text-center text-sm text-ink/50">
              Want the long version? Try the{" "}
              <a href="/scorecard" className="font-semibold underline underline-offset-2">
                full growth scorecard
              </a>
              .
            </p>
          </div>
        </section>
        <FooterKree8 />
        <FloatingWhatsApp />
      </main>
    </SiteShell>
  );
}
