import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { BIZ, ChoiceButtons, Verdict, inr, type Biz, type GameResult } from "./shared";

const LENGTH = 25; // seconds
const LIFE = 3200; // ms a customer waits before leaving
type Msg = { id: number; text: string; born: number; state: "wait" | "done" | "gone" };
type Phase = "intro" | "play" | "honest" | "result";

const HONEST = [
  { label: "Within 5 minutes", value: 0.1, score: 90 },
  { label: "Within an hour", value: 0.3, score: 55 },
  { label: "When I get free", value: 0.5, score: 20 },
];

/**
 * Game 1: customers message during a rush. Tap to reply before they give up.
 * Every one you miss drips your own average bill into the leak counter.
 */
export function RushHour({ biz, onDone }: { biz: Biz; onDone: (r: GameResult) => void }) {
  const info = BIZ[biz.type];
  const [phase, setPhase] = useState<Phase>("intro");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [left, setLeft] = useState(LENGTH);
  const [now, setNow] = useState(0);
  const [res, setRes] = useState<{ caught: number; missed: number; score: number; leak: number; miss: number } | null>(null);
  const idRef = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);

  // game clock
  useEffect(() => {
    if (phase !== "play") return;
    rootRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    let start = -1;
    let nextSpawn = 400;
    let raf = 0;
    const tick = (t: number) => {
      if (start < 0) start = t;
      const el = t - start;
      setNow(t);
      setLeft(Math.max(0, LENGTH - Math.floor(el / 1000)));
      if (el >= nextSpawn && el < LENGTH * 1000 - 1500) {
        const pace = 1700 - Math.min(900, el / 25); // gets busier
        nextSpawn = el + pace * (0.7 + Math.random() * 0.6);
        const text = info.msgs[Math.floor(Math.random() * info.msgs.length)];
        setMsgs((m) => [...m, { id: ++idRef.current, text, born: t, state: "wait" }]);
      }
      setMsgs((m) => m.map((x) => (x.state === "wait" && t - x.born > LIFE ? { ...x, state: "gone" } : x)));
      if (el >= LENGTH * 1000) {
        // anyone still waiting when the rush ends has left too
        setMsgs((m) => m.map((x) => (x.state === "wait" ? { ...x, state: "gone" } : x)));
        setPhase("honest");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, info.msgs]);

  const caught = msgs.filter((m) => m.state === "done").length;
  const missed = msgs.filter((m) => m.state === "gone").length;
  const leakNow = missed * biz.bill;

  const reply = (id: number) =>
    setMsgs((m) => m.map((x) => (x.id === id && x.state === "wait" ? { ...x, state: "done" } : x)));

  const finishHonest = (missRate: number) => {
    const h = HONEST.find((o) => o.value === missRate)!;
    const total = caught + missed || 1;
    const catchPct = Math.round((caught / total) * 100);
    const score = Math.round(catchPct * 0.4 + h.score * 0.6);
    // rough maths with their own numbers: 1 in 5 of the people left waiting would have bought
    const leak = Math.round(biz.daily * missRate * 0.2 * biz.bill * 30);
    setRes({ caught, missed, score, leak, miss: missRate });
    setPhase("result");
    onDone({
      score,
      leak,
      lose: `About ${inr(leak)} a month from enquiries that wait too long for a reply.`,
      fix: "WhatsApp AI replies in seconds, day and night, and books them for you.",
      summary: `replied to ${caught} of ${caught + missed} in the rush hour game`,
    });
  };

  const replay = () => {
    setMsgs([]);
    setLeft(LENGTH);
    setRes(null);
    setPhase("intro");
  };

  if (phase === "intro")
    return (
      <div>
        <p className="font-display text-2xl font-bold leading-tight md:text-3xl">It's rush hour at your {info.place}. 📱</p>
        <p className="mt-2 max-w-xl text-ink/65">
          Customers are messaging. Tap each one to reply before they give up and go to someone else. Every
          customer you lose drips <b>{inr(biz.bill)}</b> out of your till.
        </p>
        <button
          type="button"
          onClick={() => setPhase("play")}
          className="btn-lift mt-6 inline-flex h-12 items-center gap-2 rounded-full border-2 border-ink bg-[#34c759] px-6 font-bold text-white shadow-pixel"
        >
          <MessageCircle className="h-4 w-4" /> Open WhatsApp
        </button>
      </div>
    );

  if (phase === "play")
    return (
      <div ref={rootRef} className="grid gap-5 md:grid-cols-[1fr_15rem] md:items-start">
        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] border-[3px] border-ink bg-[#efe7dc] shadow-[6px_6px_0_0_#111]">
          <div className="flex items-center justify-between bg-[#075e54] px-4 py-3 text-white">
            <span className="text-sm font-bold">Your business 💬</span>
            <span className="font-mono text-xs tabular-nums">0:{String(left).padStart(2, "0")}</span>
          </div>
          <ul className="flex h-[22rem] flex-col justify-end gap-2 overflow-hidden p-3">
            {msgs.slice(-6).map((m) => {
              const life = Math.max(0, 1 - (now - m.born) / LIFE);
              return (
                <li key={m.id} className="rush-in">
                  <button
                    type="button"
                    disabled={m.state !== "wait"}
                    onClick={() => reply(m.id)}
                    className={`w-full rounded-2xl border-2 px-3 py-2 text-left text-sm shadow-[2px_2px_0_0_#111] transition-all ${
                      m.state === "wait"
                        ? "border-ink bg-white active:scale-95"
                        : m.state === "done"
                          ? "border-[#34c759] bg-[#d9fdd3]"
                          : "rush-gone border-[#ff2d55] bg-[#ffe3f0] opacity-70"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold">{m.text}</span>
                      <span className="shrink-0 text-xs font-bold">
                        {m.state === "wait" ? "Tap to reply" : m.state === "done" ? "Replied ✅" : "Left 💸"}
                      </span>
                    </span>
                    {m.state === "wait" && (
                      <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-ink/10">
                        <span className="block h-full rounded-full bg-[#ff9500]" style={{ width: `${life * 100}%` }} />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
          <div className="rounded-2xl border-2 border-ink bg-[#d9fdd3] p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/50">Replied</p>
            <p className="font-display text-3xl font-bold tabular-nums">{caught}</p>
          </div>
          <div className="rounded-2xl border-2 border-ink bg-ink p-4 text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">Money leaking</p>
            <p key={leakNow} className="pg-bump font-display text-3xl font-bold tabular-nums text-[#ff4fa3]">
              {inr(leakNow)}
            </p>
          </div>
        </div>
      </div>
    );

  if (phase === "honest")
    return (
      <div className="pg-card-in">
        <p className="font-mono text-xs font-semibold text-ink/45">
          rush over: you replied to {caught}, lost {missed}
        </p>
        <p className="mt-2 font-display text-2xl font-bold leading-tight">Now be honest. 🙈</p>
        <p className="mt-1 text-ink/65">On a real busy day, how fast do you usually reply to a new WhatsApp?</p>
        <ChoiceButtons options={HONEST.map((h) => ({ label: h.label, value: h.value }))} onPick={finishHonest} />
      </div>
    );

  return (
    <Verdict
      score={res!.score}
      title={res!.score >= 70 ? "Fast hands. Your customers feel heard. ⚡" : "Customers are leaving on seen. 💸"}
      fix="WhatsApp AI replies in seconds, even at 2 am, answers prices and books the slot. You only handle the fun part."
      onReplay={replay}
    >
      You replied to {res!.caught} of {res!.caught + res!.missed} in 25 seconds. With your numbers ({biz.daily}{" "}
      enquiries a day, {inr(biz.bill)} each), if even 1 in 5 of the people left waiting would have bought, that's
      roughly <b className="text-ink">{inr(res!.leak)} a month</b> walking to someone else.
    </Verdict>
  );
}
