import { useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";
import { BIZ, ChoiceButtons, Verdict, type Biz, type GameResult } from "./shared";

const PHONE = "90000 12345";
const PHONE_OPTS = ["98300 54321", "90000 54321", "90000 12345", "I didn't see one"];
const BOOK_OPTS = ["Top right", "Middle of the page", "There wasn't one", "No idea"];
type Phase = "intro" | "messy" | "q1" | "clean" | "q2" | "own" | "result";

function MessySite({ name }: { name: string }) {
  return (
    <div className="h-64 overflow-hidden bg-[#fff8c4] p-3 font-serif text-[11px] leading-tight text-[#333] md:h-72">
      <div className="messy-marquee whitespace-nowrap bg-[#ff0000] py-0.5 text-[10px] font-bold text-yellow-200">
        ★★★ WELCOME TO OUR OFFICIAL WEB SITE ★★★ BEST QUALITY ★★★ SINCE 1998 ★★★ CALL NOW ★★★
      </div>
      <div className="mt-2 flex items-start gap-2">
        <div className="h-14 w-14 shrink-0 bg-[repeating-linear-gradient(45deg,#ccc_0_4px,#eee_4px_8px)]" />
        <div>
          <p className="font-bold text-[#00f] underline">{name.toUpperCase()} - HOME PAGE</p>
          <p className="mt-1 text-[10px]">Home | About Us | Our Vision | Mission | Gallery | Gallery 2 | News | Links | Contact</p>
        </div>
      </div>
      <p className="mt-2 text-[10px] text-[#666]">
        We are one of the leading and most trusted names, providing best in class quality services to valued
        customers with dedication and passion for excellence in a customer centric approach since many years...
      </p>
      <div className="mt-2 grid grid-cols-3 gap-1">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-8 bg-[repeating-linear-gradient(-45deg,#ddd_0_3px,#f2f2f2_3px_6px)]" />
        ))}
      </div>
      <p className="mt-2 text-[10px] text-[#999]">Visitor counter: 004512 · Best viewed in 1024x768</p>
      <p className="mt-1 text-[8px] text-[#aaa]">Contact: {PHONE}</p>
    </div>
  );
}

function CleanSite({ name, place }: { name: string; place: string }) {
  return (
    <div className="h-64 bg-white p-4 md:h-72 md:p-5">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-bold">{name}</span>
        <span className="rounded-full border-2 border-ink bg-pixel-yellow px-3 py-1 text-xs font-bold">Book now</span>
      </div>
      <p className="mt-5 font-display text-2xl font-bold leading-tight md:text-3xl">The {place} your area loves.</p>
      <p className="mt-1 text-sm text-ink/60">Open today 9 am to 10 pm · 4.8 ★ on Google</p>
      <div className="mt-4 flex gap-2">
        <span className="rounded-full border-2 border-ink bg-[#34c759] px-4 py-2 text-xs font-bold text-white">WhatsApp us</span>
        <span className="rounded-full border-2 border-ink bg-white px-4 py-2 text-xs font-bold">📞 {PHONE}</span>
      </div>
      <div className="mt-4 h-14 rounded-xl bg-[linear-gradient(135deg,#ffb36b,#ff4fa3)]" />
    </div>
  );
}

function Countdown({ onEnd }: { onEnd: () => void }) {
  const [n, setN] = useState(5);
  const end = useRef(onEnd);
  end.current = onEnd;
  useEffect(() => {
    if (n === 0) {
      end.current();
      return;
    }
    const t = setTimeout(() => setN(n - 1), 1000);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-ink font-display text-lg font-bold text-white">
      <span key={n} className="pg-bump">{n}</span>
    </span>
  );
}

/** Game 4: a website gets about five seconds. Flash two sites, quiz the player, then ask about theirs. */
export function FiveSecond({ biz, onDone }: { biz: Biz; onDone: (r: GameResult) => void }) {
  const info = BIZ[biz.type];
  const name = info.rivals[2];
  const [phase, setPhase] = useState<Phase>("intro");
  const [messy, setMessy] = useState<number[]>([]);
  const [clean, setClean] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const quiz = (which: "messy" | "clean", got: number[], set: (v: number[]) => void, next: Phase) => {
    const step = got.length;
    const isPhone = step === 0;
    const correct = isPhone ? 2 : which === "messy" ? 2 : 0;
    return (
      <div key={`${which}${step}`} className="step-swap">
        <p className="font-mono text-xs font-semibold text-ink/45">
          {which === "messy" ? "site 1" : "site 2"} · question {step + 1} of 2
        </p>
        <p className="mt-2 font-display text-2xl font-bold leading-tight">
          {isPhone ? "What was their phone number?" : "Where was the Book button?"}
        </p>
        <ChoiceButtons
          options={(isPhone ? PHONE_OPTS : BOOK_OPTS).map((label, i) => ({ label, value: i }))}
          onPick={(v) => {
            const all = [...got, v === correct ? 1 : 0];
            set(all);
            if (all.length === 2) setPhase(next);
          }}
        />
      </div>
    );
  };

  const own = [
    { label: "Yes, easily", value: 90 },
    { label: "Not sure", value: 45 },
    { label: "I don't have a website", value: 10 },
  ];

  const finish = (v: number) => {
    setScore(v);
    setPhase("result");
    onDone({
      score: v,
      lose:
        v >= 70
          ? "Little here. Keep the site fast and clear."
          : "Visitors who can't find your number or a Book button in seconds just go back to Google.",
      fix: "A fast mobile website with WhatsApp, call and booking buttons right on the first screen.",
      summary: v >= 70 ? "my website passes the 5-second test" : "my website may fail the 5-second test",
    });
  };

  const replay = () => {
    setMessy([]);
    setClean([]);
    setPhase("intro");
  };

  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

  return (
    <div>
      {phase === "intro" && (
        <div>
          <p className="font-display text-2xl font-bold leading-tight md:text-3xl">A new customer gives your website 5 seconds. 👀</p>
          <p className="mt-2 max-w-xl text-ink/65">
            We'll flash two websites for the same {info.place}. Look carefully, then answer two quick questions about each.
          </p>
          <button
            type="button"
            onClick={() => setPhase("messy")}
            className="btn-lift mt-6 inline-flex h-12 items-center gap-2 rounded-full border-2 border-ink bg-[#007aff] px-6 font-bold text-white shadow-pixel"
          >
            <Eye className="h-4 w-4" /> Show me site 1
          </button>
        </div>
      )}

      {(phase === "messy" || phase === "clean") && (
        <div className="pg-card-in">
          <div className="mb-3 flex items-center gap-3">
            <Countdown onEnd={() => setPhase(phase === "messy" ? "q1" : "q2")} />
            <span className="font-bold">Look fast...</span>
          </div>
          <div className="overflow-hidden rounded-xl border-2 border-ink shadow-pixel">
            <div className="flex h-7 items-center gap-1.5 border-b-2 border-ink bg-[#f4f2ec] px-2.5">
              <span className="os-dot bg-pixel-pink" />
              <span className="os-dot bg-pixel-yellow" />
              <span className="os-dot bg-pixel-green" />
              <span className="mx-auto pr-10 font-mono text-[11px] text-ink/55">
                {phase === "messy" ? "old-website.html" : "new-website.site"}
              </span>
            </div>
            {phase === "messy" ? <MessySite name={name} /> : <CleanSite name={name} place={info.place} />}
          </div>
        </div>
      )}

      {phase === "q1" && messy.length < 2 && quiz("messy", messy, setMessy, "clean")}
      {phase === "q2" && clean.length < 2 && quiz("clean", clean, setClean, "own")}

      {phase === "own" && (
        <div className="pg-card-in">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border-2 border-ink bg-[#ffe3f0] p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/50">Old site</p>
              <p className="font-display text-3xl font-bold">{sum(messy)}/2</p>
            </div>
            <div className="rounded-2xl border-2 border-ink bg-[#d9fdd3] p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/50">New site</p>
              <p className="font-display text-3xl font-bold">{sum(clean)}/2</p>
            </div>
          </div>
          <p className="mt-4 text-ink/70">Same business, same phone number. Only the website changed.</p>
          <p className="mt-3 font-display text-2xl font-bold leading-tight">
            Could a stranger find your number and book on your website in 5 seconds?
          </p>
          <ChoiceButtons options={own} onPick={finish} />
        </div>
      )}

      {phase === "result" && (
        <Verdict
          score={score}
          title={score >= 70 ? "Your website passes the blink test. ✨" : "Your website might be losing them in 5 seconds. ⏳"}
          fix="A fast mobile website with WhatsApp, call and Book buttons on the very first screen. You see a free demo before you pay."
          onReplay={replay}
        >
          You scored {sum(messy)}/2 on the old site and {sum(clean)}/2 on the new one. A customer on a phone
          doesn't dig. If the number and the Book button aren't right there, they go back to Google and tap
          the next name.
        </Verdict>
      )}
    </div>
  );
}
