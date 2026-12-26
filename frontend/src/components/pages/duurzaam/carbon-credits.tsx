import { Icon, type IconName } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface CarbonType {
  icon: IconName;
  tagKey: TranslationKey;
  titleKey: TranslationKey;
  textKey: TranslationKey;
  featured?: boolean;
}

const CARBON_TYPES: ReadonlyArray<CarbonType> = [
  {
    icon: "tree",
    tagKey: "dur.carbon.1tag",
    titleKey: "dur.carbon.1h",
    textKey: "dur.carbon.1p",
    featured: true,
  },
  {
    icon: "sun",
    tagKey: "dur.carbon.2tag",
    titleKey: "dur.carbon.2h",
    textKey: "dur.carbon.2p",
  },
  {
    icon: "chip",
    tagKey: "dur.carbon.3tag",
    titleKey: "dur.carbon.3h",
    textKey: "dur.carbon.3p",
  },
];

export function CarbonCredits() {
  return (
    <section className="section-dark relative overflow-hidden py-[clamp(72px,10vw,128px)]">
      <div className="container max-w-[900px]">
        <Reveal>
          <SectionHeading
            dark
            eyebrowKey="dur.carbon.eyebrow"
            titleKey="dur.carbon.title"
            leadKey="dur.carbon.lead"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 min-[900px]:grid-cols-3">
          {CARBON_TYPES.map((type, index) => (
            <Reveal key={type.titleKey} delay={index * 0.08} className="h-full">
              <article
                className={cn(
                  "relative h-full rounded-[20px] border border-white/[0.14] bg-white/[0.04] p-[26px] transition-[transform,background-color] duration-300 ease-brand hover:-translate-y-[3px] hover:bg-white/[0.07]",
                  type.featured &&
                    "border-gold-400/50 bg-[linear-gradient(150deg,rgba(251,191,36,0.10),rgba(5,150,105,0.08))]",
                )}
              >
                {type.featured ? (
                  <span className="absolute -top-3 right-5 rounded-full bg-[linear-gradient(135deg,var(--gold-500),var(--gold-600))] px-3.5 py-[5px] text-[11px] font-extrabold tracking-[0.14em] text-brand-950 uppercase">
                    <TranslatedText k="dur.carbon.badge" />
                  </span>
                ) : null}
                <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-gold-400 uppercase">
                  <Icon name={type.icon} className="size-[17px]" />
                  <TranslatedText k={type.tagKey} />
                </p>
                <h3 className="mb-2 text-[1.28rem] text-white">
                  <TranslatedText k={type.titleKey} />
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-white/75">
                  <TranslatedText k={type.textKey} />
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-7 max-w-[70ch] text-[15px] text-white/[0.72]">
            <TranslatedText k="dur.carbon.note" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
