import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";

interface Step {
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

const STEPS: ReadonlyArray<Step> = [
  { titleKey: "dur.steps.1h", textKey: "dur.steps.1p" },
  { titleKey: "dur.steps.2h", textKey: "dur.steps.2p" },
  { titleKey: "dur.steps.3h", textKey: "dur.steps.3p" },
  { titleKey: "dur.steps.4h", textKey: "dur.steps.4p" },
];

export function StepsSection() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrowKey="dur.steps.eyebrow"
            titleKey="dur.steps.title"
            leadKey="dur.steps.lead"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 min-[640px]:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Reveal key={step.titleKey} delay={index * 0.07} className="h-full">
              <article className="relative h-full overflow-hidden rounded-[20px] border border-line-soft bg-white p-[clamp(24px,3vw,32px)] shadow-brand-sm transition-[transform,box-shadow] duration-300 ease-brand hover:-translate-y-[3px] hover:shadow-brand-lg">
                <span
                  aria-hidden="true"
                  className="absolute top-[18px] right-6 font-heading text-[3.2rem] leading-none font-bold text-brand-600 opacity-15"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2.5 pr-[60px] text-[1.32rem]">
                  <TranslatedText k={step.titleKey} />
                </h3>
                <p className="text-[15.5px] leading-[1.65] text-ink-700">
                  <TranslatedText k={step.textKey} />
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
