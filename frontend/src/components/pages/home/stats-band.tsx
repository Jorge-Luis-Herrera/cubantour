import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface StatItem {
  num: string | null;
  numKey?: TranslationKey;
  labelKey: TranslationKey;
}

const STATS: ReadonlyArray<StatItem> = [
  { num: "21", labelKey: "index.stats.1l" },
  { num: null, numKey: "index.stats.2n", labelKey: "index.stats.2l" },
  { num: "100%", labelKey: "index.stats.3l" },
];

export function StatsBand() {
  return (
    <div
      id="stats"
      className="relative overflow-hidden bg-[linear-gradient(120deg,var(--emerald-950)_0%,var(--emerald-900)_60%,#0b3d2c_100%)] text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(34rem_18rem_at_16%_50%,rgba(251,191,36,0.09),transparent_55%),radial-gradient(30rem_20rem_at_88%_60%,rgba(16,185,129,0.18),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 min-[560px]:grid-cols-3">
        {STATS.map((stat, index) => (
          <div
            key={stat.labelKey}
            className={cn(
              "flex items-center justify-start gap-4 px-[clamp(24px,6vw,48px)] py-5",
              "min-[560px]:flex-col min-[560px]:justify-center min-[560px]:gap-2.5 min-[560px]:py-[34px] min-[560px]:text-center",
              index > 0 &&
                "border-t border-white/[0.12] min-[560px]:border-t-0 min-[560px]:border-l",
            )}
          >
            <span className="bg-[linear-gradient(120deg,#fff_20%,var(--gold-400)_100%)] bg-clip-text font-heading text-[clamp(1.9rem,3vw,2.6rem)] leading-none font-extrabold text-transparent [-webkit-text-fill-color:transparent]">
              {stat.numKey ? <TranslatedText k={stat.numKey} /> : stat.num}
            </span>
            <span className="max-w-[22ch] text-[13px] leading-[1.5] text-white/[0.72]">
              <TranslatedText k={stat.labelKey} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
