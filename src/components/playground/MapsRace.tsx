import { useState } from "react";
import { MapPin, Star } from "lucide-react";
import { BIZ, Verdict, type Biz, type GameResult } from "./shared";

const QS = [
  { q: "Does your Google profile have 10 or more real photos?", rival: "just added new photos" },
  { q: "Do you have more than 50 Google reviews?", rival: "got 3 new reviews today" },
  { q: "Do you reply to your Google reviews?", rival: "replied to every review" },
  { q: "Are your opening hours and phone number correct on Google?", rival: "updated their hours" },
  { q: "Is your website linked on your Google profile?", rival: "added a booking link" },
];
const RANK_SCORE = [100, 80, 55, 30, 10];
const ROW = 58;

type Shop = { name: string; rating: string; you?: boolean };

/** Game 2: you start 5th on Maps. Every honest "yes" overtakes a rival. */
export function MapsRace({ biz, onDone }: { biz: Biz; onDone: (r: GameResult) => void }) {
  const info = BIZ[biz.type];
  const start = (): Shop[] => [
    { name: info.rivals[0], rating: "4.7" },
    { name: info.rivals[1], rating: "4.6" },
    { name: info.rivals[2], rating: "4.4" },
    { name: info.rivals[3], rating: "4.3" },
    { name: `Your ${info.place}`, rating: "4.8", you: true },
  ];
  const [list, setList] = useState<Shop[]>(start);
  const [step, setStep] = useState(0);
  const [news, setNews] = useState<string | null>(null);
  const [done, setDone] = useState<null | { rank: number; score: number }>(null);

  const yourRank = list.findIndex((s) => s.you);

  const answer = (yes: boolean) => {
    let next = list;
    if (yes && yourRank > 0) {
      next = [...list];
      [next[yourRank - 1], next[yourRank]] = [next[yourRank], next[yourRank - 1]];
      setNews(`You overtook ${list[yourRank - 1].name}! 🚀`);
    } else if (!yes) {
      const rival = list.find((s) => !s.you)!;
      setNews(`Meanwhile, ${rival.name} ${QS[step].rival}. 😬`);
    } else setNews("Still #1. Nobody can touch you. 👑");
    setList(next);
    if (step + 1 < QS.length) setStep(step + 1);
    else {
      const rank = next.findIndex((s) => s.you);
      const score = RANK_SCORE[rank];
      setDone({ rank: rank + 1, score });
      onDone({
        score,
        lose:
          rank <= 1
            ? "Not much on Maps. Keep the reviews coming."
            : `You show up #${rank + 1} nearby, so many searchers tap a rival first.`,
        fix: "We set up your Google profile, photos, hours and a review system so you climb.",
        summary: `ranked #${rank + 1} of 5 in the Maps race`,
      });
    }
  };

  const replay = () => {
    setList(start());
    setStep(0);
    setNews(null);
    setDone(null);
  };

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1.05fr] md:items-start">
      {/* mini Maps */}
      <div className="overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-pixel">
        <div className="relative h-24 bg-[linear-gradient(135deg,#e8f1e4,#dbe9f5)]">
          <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 300 96" preserveAspectRatio="none">
            <path d="M0 60 C80 40 140 90 300 50" stroke="#fff" strokeWidth="10" fill="none" />
            <path d="M120 0 L150 96" stroke="#fff" strokeWidth="7" fill="none" />
          </svg>
          <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold">
            🔍 {info.place} near me
          </span>
          <MapPin className="maps-bob absolute left-[58%] top-9 h-8 w-8 fill-[#ff2d55] text-ink" />
        </div>
        <ol className="relative" style={{ height: ROW * 5 }}>
          {list.map((s, i) => (
            <li
              key={s.name}
              className={`absolute inset-x-0 flex items-center gap-3 border-t border-ink/10 px-4 transition-transform duration-700 ease-[cubic-bezier(.3,1.4,.5,1)] ${
                s.you ? "z-10 bg-[#fffbe0]" : "bg-white"
              }`}
              style={{ height: ROW, transform: `translateY(${i * ROW}px)` }}
            >
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink text-xs font-bold ${s.you ? "bg-pixel-yellow" : "bg-white"}`}>
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-sm ${s.you ? "font-black" : "font-semibold"}`}>
                  {s.name} {s.you && "← you"}
                </span>
                <span className="flex items-center gap-1 text-xs text-ink/55">
                  {s.rating} <Star className="h-3 w-3 fill-[#fbbc04] text-[#fbbc04]" />
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        {done ? (
          <Verdict
            score={done.score}
            title={done.rank === 1 ? "#1 on Maps. The phone rings for you. 👑" : `You're #${done.rank}. Customers are calling them. 📍`}
            fix="We set up and fill your Google profile (photos, hours, website link) and add a review system, so you climb and stay up."
            onReplay={replay}
          >
            {done.rank > 1
              ? `Your rating is the best on the list, and you're still #${done.rank}. People nearby usually tap one of the first few names they see. Google rewards complete profiles and fresh reviews, not just good food or good service.`
              : "You've done the boring Google work, and it shows. Now make sure every enquiry from Maps gets an instant reply."}
          </Verdict>
        ) : (
          <div key={step} className="step-swap">
            <p className="font-mono text-xs font-semibold text-ink/45">
              lap {step + 1} of {QS.length} · you're #{yourRank + 1}
            </p>
            <p className="mt-2 font-display text-2xl font-bold leading-tight">{QS[step].q}</p>
            <div className="mt-5 flex gap-3">
              <button type="button" onClick={() => answer(true)} className="btn-lift h-12 flex-1 rounded-full border-2 border-ink bg-[#34c759] font-bold text-white shadow-pixel">
                Yes 👍
              </button>
              <button type="button" onClick={() => answer(false)} className="btn-lift h-12 flex-1 rounded-full border-2 border-ink bg-white font-bold shadow-pixel">
                Not yet 🙈
              </button>
            </div>
            {news && <p className="pg-badge-in mt-4 text-sm font-bold text-ink/70">{news}</p>}
            {step === 0 && !news && (
              <p className="mt-4 text-sm text-ink/55">You have the best rating on the street. So why are you last? Answer honestly and watch.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
