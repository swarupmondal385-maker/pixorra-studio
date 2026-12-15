import { useState } from "react";
import { BIZ, Verdict, type Biz, type GameResult } from "./shared";

type Side = { line: string; good: boolean; art: "photos" | "none" | "plain" };
type Round = { win: string; good: Side; bad: Side; ask: string };

const ROUNDS: Round[] = [
  {
    win: "real photos",
    good: { line: "24 photos · inside, food, team", good: true, art: "photos" },
    bad: { line: "No photos yet", good: false, art: "none" },
    ask: "Does your Google profile show real photos?",
  },
  {
    win: "lots of reviews",
    good: { line: "4.6 ★ · 240 reviews", good: true, art: "plain" },
    bad: { line: "5.0 ★ · 3 reviews", good: false, art: "plain" },
    ask: "Do you have plenty of recent reviews?",
  },
  {
    win: "the quick reply",
    good: { line: "Usually replies in 2 minutes", good: true, art: "plain" },
    bad: { line: "Usually replies in a day", good: false, art: "plain" },
    ask: "Would a new customer get a reply from you within minutes?",
  },
  {
    win: "a website with booking",
    good: { line: "Website · Book online in 1 tap", good: true, art: "plain" },
    bad: { line: "No website · Call to ask", good: false, art: "plain" },
    ask: "Can people see prices and book on your website?",
  },
  {
    win: "a fresh Instagram",
    good: { line: "Posted a reel today", good: true, art: "photos" },
    bad: { line: "Last post: 2023", good: false, art: "none" },
    ask: "Have you posted something this week?",
  },
];

const PICS: Record<Biz["type"], string[]> = {
  cafe: ["☕", "🍰", "🪴"],
  clinic: ["🩺", "🛋️", "👩‍⚕️"],
  gym: ["🏋️", "🧘", "🥤"],
  salon: ["💇", "💅", "🪞"],
  coaching: ["📚", "👩‍🏫", "🏆"],
  shop: ["🛍️", "🧺", "🎁"],
};

/** Game 3: play the customer. Pick a shop, see why, then check which shop you are. */
export function CustomerChoice({ biz, onDone }: { biz: Biz; onDone: (r: GameResult) => void }) {
  const info = BIZ[biz.type];
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<null | boolean>(null);
  const [yes, setYes] = useState<boolean[]>([]);
  const shuffle = () => ROUNDS.map(() => Math.random() < 0.5);
  const [order, setOrder] = useState<boolean[]>(shuffle);
  const finished = yes.length === ROUNDS.length;
  const r = ROUNDS[Math.min(round, ROUNDS.length - 1)];
  const sides = order[round] ? [r.good, r.bad] : [r.bad, r.good];
  const names = [info.rivals[round % 4], info.rivals[(round + 1) % 4]];

  const self = (v: boolean) => {
    const all = [...yes, v];
    setYes(all);
    setPicked(null);
    if (all.length < ROUNDS.length) setRound(round + 1);
    else {
      const score = all.filter(Boolean).length * 20;
      const gaps = ROUNDS.filter((_, i) => !all[i]).map((x) => x.win);
      onDone({
        score,
        lose: gaps.length
          ? `Customers comparing you lean to the shop with ${gaps.slice(0, 2).join(" and ")}.`
          : "Nothing here. You look like the shop people pick.",
        fix: "Photos, reviews, instant replies, a booking website and fresh reels, set up as one system.",
        summary: `looks like the winning shop in ${all.filter(Boolean).length} of 5 rounds`,
      });
    }
  };

  const replay = () => {
    setOrder(shuffle());
    setRound(0);
    setPicked(null);
    setYes([]);
  };

  if (finished) {
    const n = yes.filter(Boolean).length;
    const gaps = ROUNDS.filter((_, i) => !yes[i]).map((x) => x.win);
    return (
      <Verdict
        score={n * 20}
        title={n >= 4 ? "You're the shop people pick. 🏆" : `You'd lose ${5 - n} of 5 customers to the shop next door. 😬`}
        fix="Real photos, steady reviews, instant WhatsApp replies, a website that books and fresh reels. Pixorra sets these up together."
        onReplay={replay}
      >
        You chose like a real customer. {gaps.length ? `The other shop wins on ${gaps.join(", ")}.` : "And your business already has what you chose."}
      </Verdict>
    );
  }

  return (
    <div key={round} className="step-swap">
      <p className="font-mono text-xs font-semibold text-ink/45">
        round {round + 1} of {ROUNDS.length} · you're the customer now
      </p>
      <p className="mt-2 font-display text-2xl font-bold leading-tight">
        You need a {info.place} tonight. Which one do you pick?
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3 md:gap-5">
        {sides.map((s, i) => {
          const chosen = picked !== null && s.good === picked;
          return (
            <button
              key={i}
              type="button"
              disabled={picked !== null}
              onClick={() => setPicked(s.good)}
              className={`overflow-hidden rounded-2xl border-2 border-ink bg-white text-left shadow-pixel transition-all ${
                picked === null ? "btn-lift hover:-rotate-1" : chosen ? "scale-[1.02] ring-4 ring-pixel-yellow" : "opacity-50"
              }`}
            >
              {s.art === "photos" ? (
                <span className="grid h-24 grid-cols-3 gap-1 bg-ink/5 p-1 md:h-32">
                  {PICS[biz.type].map((e, j) => (
                    <span
                      key={j}
                      className={`grid place-items-center rounded-md text-2xl md:text-4xl ${["bg-[#ffd9a8]", "bg-[#ffc2dd]", "bg-[#cfe3ff]"][j]}`}
                    >
                      {e}
                    </span>
                  ))}
                </span>
              ) : s.art === "none" ? (
                <span className="grid h-24 place-items-center bg-[repeating-linear-gradient(45deg,#eee_0_10px,#f7f7f7_10px_20px)] font-mono text-xs text-ink/40 md:h-32">
                  no photos
                </span>
              ) : (
                <span className="grid h-24 place-items-center bg-[linear-gradient(135deg,#dbe9f5,#e8f1e4)] text-3xl md:h-32 md:text-5xl">
                  {info.emoji}
                </span>
              )}
              <span className="block p-3 md:p-4">
                <span className="block truncate font-display text-base font-bold md:text-lg">{names[i]}</span>
                <span className="mt-1 block text-xs font-semibold text-ink/65 md:text-sm">{s.line}</span>
              </span>
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="pg-card-in mt-5 rounded-2xl border-2 border-ink bg-cream p-4 md:p-5">
          <p className="font-bold">
            {picked ? `Good eye. You went for ${r.win}. 👀` : `Interesting! Plenty of customers would go for ${r.win} instead.`}
          </p>
          <p className="mt-2 text-ink/70">Now flip it. {r.ask}</p>
          <div className="mt-3 flex gap-3">
            <button type="button" onClick={() => self(true)} className="btn-lift h-11 flex-1 rounded-full border-2 border-ink bg-[#34c759] font-bold text-white shadow-pixel">
              Yes, that's us
            </button>
            <button type="button" onClick={() => self(false)} className="btn-lift h-11 flex-1 rounded-full border-2 border-ink bg-white font-bold shadow-pixel">
              Not yet
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
