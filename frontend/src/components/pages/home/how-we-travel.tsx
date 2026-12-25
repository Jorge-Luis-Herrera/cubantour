import { Icon, type IconName } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";

interface ValueCard {
  icon: IconName;
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

const VALUES: ReadonlyArray<ValueCard> = [
  { icon: "leaf", titleKey: "values.1h", textKey: "values.1p" },
  { icon: "eye", titleKey: "values.2h", textKey: "values.2p" },
  { icon: "users", titleKey: "values.3h", textKey: "values.3p" },
  { icon: "sprout", titleKey: "values.4h", textKey: "values.4p" },
];

export function HowWeTravel() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container max-w-[900px]">
        <Reveal>
          <SectionHeading
            eyebrowKey="index.how.eyebrow"
            titleKey="index.how.title"
            leadKey="index.how.lead"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 min-[640px]:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, index) => (
            <Reveal
              key={value.titleKey}
              delay={index * 0.06}
              className="h-full"
            >
              <article className="group relative h-full overflow-hidden rounded-[20px] border border-line-soft bg-white p-[clamp(24px,3vw,34px)] shadow-brand-sm transition-[transform,box-shadow,border-color] duration-[350ms] ease-brand before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-[linear-gradient(180deg,var(--emerald-600),var(--gold-500))] before:opacity-0 before:transition-opacity before:duration-300 before:content-[''] hover:-translate-y-1 hover:border-brand-600/35 hover:shadow-brand-lg hover:before:opacity-100">
                <div className="mb-[18px] flex size-[52px] items-center justify-center rounded-[14px] border border-brand-600/12 bg-[linear-gradient(135deg,#ecfdf5,#d1fae5)] text-brand-700">
                  <Icon name={value.icon} className="size-[26px]" />
                </div>
                <h3 className="mb-2.5 text-[1.32rem]">
                  <TranslatedText k={value.titleKey} />
                </h3>
                <p className="text-[15.5px] leading-[1.66] text-ink-700">
                  <TranslatedText k={value.textKey} />
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
