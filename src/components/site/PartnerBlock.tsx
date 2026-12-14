import { ArrowRight, IndianRupee, Share2, UserPlus } from "lucide-react";
import { MAX_REWARD, inr } from "@/lib/partner";

const STEPS = [
  { n: "1", label: "Join free", icon: UserPlus, tint: "bg-pixel-pink" },
  { n: "2", label: "Share your code", icon: Share2, tint: "bg-pixel-cyan" },
  { n: "3", label: "Get paid", icon: IndianRupee, tint: "bg-pixel-green" },
] as const;

/** "Become a Pixorra partner" card that sits above the footer links. */
export function PartnerBlock() {
  return (
    <section
      aria-labelledby="partner-block-title"
      className="reveal relative mt-10 overflow-hidden rounded-[2rem] border-2 border-ink bg-cream shadow-pixel md:mt-14"
    >
      {/* rainbow edge, like the visiting card */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 w-2 bg-[linear-gradient(180deg,#ff4fa3,#ff9a3d,#ffd23f,#4ade80,#22d3ee,#60a5fa,#a855f7)]"
      />
      <div className="grid gap-6 p-6 pl-8 sm:p-8 sm:pl-10 md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:p-10 md:pl-12">
        <div>
          <p className="font-pixel text-[9px] leading-relaxed tracking-wider text-ink/55 sm:text-[10px]">
            PIXORRA PARTNER PROGRAM
          </p>
          <h3
            id="partner-block-title"
            className="mt-3 font-display text-[1.9rem] font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-4xl md:text-[2.6rem]"
          >
            Know a business owner?{" "}
            <span className="whitespace-nowrap">
              Earn up to{" "}
              <span className="relative inline-block">
                <span className="relative z-10">{inr(MAX_REWARD)}</span>
                <span
                  aria-hidden
                  className="absolute inset-x-[-4px] bottom-[0.08em] z-0 h-[0.38em] -rotate-1 rounded-sm bg-yellow-cta"
                />
              </span>
            </span>{" "}
            per deal.
          </h3>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/70 md:text-base">
            Students, freelancers, anyone with a business circle. Introduce a shop, clinic, gym or
            café to Pixorra. When they buy a website from us, you get paid by UPI.
          </p>
          <p className="mt-2 font-hand text-2xl leading-tight text-ink/80">
            Bas introduce karo. Baaki kaam hum karenge.
          </p>

          <ol className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
            {STEPS.map(({ n, label, icon: Icon, tint }, i) => (
              <li key={n} className="flex items-center gap-2 sm:gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white py-1 pl-1 pr-3 text-[13px] font-bold text-ink sm:text-sm">
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full border-2 border-ink ${tint}`}
                  >
                    <Icon className="h-3.5 w-3.5 text-ink" strokeWidth={2.5} />
                  </span>
                  {label}
                </span>
                {i < STEPS.length - 1 && (
                  <ArrowRight aria-hidden className="hidden h-4 w-4 text-ink/40 sm:block" />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/partner"
              className="btn-lift inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-ink bg-yellow-cta px-6 font-bold text-ink shadow-pixel"
            >
              Become a partner <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/partner#how"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-4 font-semibold text-ink/70 underline-offset-4 hover:text-ink hover:underline"
            >
              See how it works
            </a>
          </div>
          <p className="mt-3 text-xs font-semibold text-ink/45">
            Free to join. No selling, no targets.
          </p>
        </div>

        <div className="relative mx-auto hidden w-44 md:block lg:w-52">
          <div
            aria-hidden
            className="absolute inset-4 rounded-full bg-[radial-gradient(circle,#ffd23f_0%,rgba(255,210,63,0)_70%)]"
          />
          <img
            src="/mascot/pixor-wave-white.webp"
            alt="Pixor, the Pixorra mascot, waving"
            loading="lazy"
            className="relative w-full drop-shadow-[4px_4px_0_rgba(17,17,17,0.9)]"
          />
          <span className="absolute -right-2 top-4 rotate-6 rounded-xl border-2 border-ink bg-white px-2.5 py-1 font-display text-sm font-bold shadow-pixel">
            +{inr(MAX_REWARD)}
          </span>
        </div>
      </div>
    </section>
  );
}
