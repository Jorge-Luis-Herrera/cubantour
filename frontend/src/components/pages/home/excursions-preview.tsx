import { ArrowLink } from "@/components/shared/arrow-link";
import { ExcursionCard } from "@/components/shared/excursion-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import type { TranslationKey } from "@/i18n/types";

interface PreviewExcursion {
  imageSrc: string;
  altKey: TranslationKey;
  badgeKey: TranslationKey;
  metaKey: TranslationKey;
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

const EXCURSIONS: ReadonlyArray<PreviewExcursion> = [
  {
    imageSrc: "/images/exc-vinales.jpg",
    altKey: "alt.exc.1",
    badgeKey: "exc.badge.1d",
    metaKey: "exc.1m",
    titleKey: "exc.1h",
    textKey: "exc.1p",
  },
  {
    imageSrc: "/images/exc-mangrove.jpg",
    altKey: "alt.exc.2",
    badgeKey: "exc.badge.1d",
    metaKey: "exc.2m",
    titleKey: "exc.2h",
    textKey: "exc.2p",
  },
  {
    imageSrc: "/images/exc-coral.jpg",
    altKey: "alt.exc.3",
    badgeKey: "exc.badge.1d",
    metaKey: "exc.3m",
    titleKey: "exc.3h",
    textKey: "exc.3p",
  },
  {
    imageSrc: "/images/exc-habana.jpg",
    altKey: "alt.exc.4",
    badgeKey: "exc.badge.half",
    metaKey: "exc.4m",
    titleKey: "exc.4h",
    textKey: "exc.4p",
  },
];

export function ExcursionsPreview() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container">
        <div className="max-w-[900px]">
          <Reveal>
            <SectionHeading
              eyebrowKey="index.excprev.eyebrow"
              titleKey="index.excprev.title"
              leadKey="index.excprev.lead"
            />
          </Reveal>
          <Reveal>
            <ArrowLink href="/excursies" labelKey="index.excprev.link" />
          </Reveal>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 min-[900px]:grid-cols-2 min-[900px]:gap-6">
          {EXCURSIONS.map((excursion, index) => (
            <ExcursionCard
              key={excursion.titleKey}
              {...excursion}
              href="/contact"
              delay={index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
