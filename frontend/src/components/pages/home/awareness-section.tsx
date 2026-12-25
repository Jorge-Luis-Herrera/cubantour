import { ArrowLink } from "@/components/shared/arrow-link";
import { PhotoFigure } from "@/components/shared/photo-figure";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";

interface AwarenessItem {
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

const ITEMS: ReadonlyArray<AwarenessItem> = [
  { titleKey: "aware.1h", textKey: "aware.1p" },
  { titleKey: "aware.2h", textKey: "aware.2p" },
  { titleKey: "aware.3h", textKey: "aware.3p" },
  { titleKey: "aware.4h", textKey: "aware.4p" },
];

export function AwarenessSection() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container max-w-[900px]">
        <PhotoFigure
          src="/images/bewust-coraal.jpg"
          altKey="alt.fig.coral"
          captionKey="index.bew.fig.c"
          tall
        />

        <Reveal>
          <SectionHeading
            eyebrowKey="index.bew.eyebrow"
            titleKey="index.bew.title"
            leadKey="index.bew.lead"
          />
        </Reveal>

        {ITEMS.map((item, index) => (
          <Reveal key={item.titleKey}>
            <h3
              className={
                index === 0
                  ? "mb-2.5 text-[clamp(1.3rem,2vw,1.55rem)]"
                  : "mt-[clamp(40px,5vw,56px)] mb-2.5 text-[clamp(1.3rem,2vw,1.55rem)]"
              }
            >
              <TranslatedText k={item.titleKey} />
            </h3>
            <p className="max-w-[68ch] text-ink-700">
              <TranslatedText k={item.textKey} />
            </p>
          </Reveal>
        ))}

        <Reveal className="mt-7">
          <ArrowLink href="/duurzaam" labelKey="index.bew.link" />
        </Reveal>
      </div>
    </section>
  );
}
