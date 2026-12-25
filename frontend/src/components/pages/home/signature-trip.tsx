import Link from "next/link";

import { Icon } from "@/components/shared/icon";
import { PhotoFigure } from "@/components/shared/photo-figure";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import { buttonVariants } from "@/components/ui/button";
import type { TranslationKey } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface TimelineItem {
  chip: string;
  labelKey: TranslationKey;
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

const TIMELINE: ReadonlyArray<TimelineItem> = [
  {
    chip: "1–3",
    labelKey: "days.1l",
    titleKey: "days.1h",
    textKey: "days.1p",
  },
  {
    chip: "4–6",
    labelKey: "days.2l",
    titleKey: "days.2h",
    textKey: "days.2p",
  },
  {
    chip: "7–8",
    labelKey: "days.3l",
    titleKey: "days.3h",
    textKey: "days.3p",
  },
  {
    chip: "9–10",
    labelKey: "days.4l",
    titleKey: "days.4h",
    textKey: "days.4p",
  },
  {
    chip: "11–13",
    labelKey: "days.5l",
    titleKey: "days.5h",
    textKey: "days.5p",
  },
  {
    chip: "14–16",
    labelKey: "days.6l",
    titleKey: "days.6h",
    textKey: "days.6p",
  },
  {
    chip: "17–19",
    labelKey: "days.7l",
    titleKey: "days.7h",
    textKey: "days.7p",
  },
  {
    chip: "20–21",
    labelKey: "days.8l",
    titleKey: "days.8h",
    textKey: "days.8p",
  },
];

export function SignatureTrip() {
  return (
    <section className="section-dark relative overflow-hidden py-[clamp(72px,10vw,128px)]">
      <div className="container max-w-[900px]">
        <Reveal>
          <SectionHeading
            dark
            eyebrowKey="index.sig.eyebrow"
            titleKey="index.sig.title"
            leadKey="index.sig.lead"
          />
        </Reveal>

        <div className="relative mt-2 before:absolute before:top-2.5 before:bottom-2.5 before:left-[21px] before:w-0.5 before:bg-[linear-gradient(180deg,rgba(251,191,36,0.55),rgba(251,191,36,0.12))] before:content-['']">
          {TIMELINE.map((item, index) => (
            <Reveal
              key={item.labelKey}
              delay={index * 0.04}
              className={cn(
                "relative grid grid-cols-[44px_1fr] gap-4 py-3",
                index > 0 && "mt-1",
              )}
            >
              <span
                aria-hidden="true"
                className="z-[1] flex size-11 items-center justify-center rounded-full border border-gold-400/35 bg-gold-400/12 text-sm font-bold text-gold-400"
              >
                {item.chip}
              </span>
              <div>
                <div className="mb-1 text-[11px] font-bold tracking-[0.16em] text-gold-400 uppercase">
                  <TranslatedText k={item.labelKey} />
                </div>
                <h3 className="mb-1 text-[1.18rem] text-white">
                  <TranslatedText k={item.titleKey} />
                </h3>
                <p className="text-[14.5px] leading-[1.62] text-white/[0.74]">
                  <TranslatedText k={item.textKey} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <Link
            href="/reis"
            className={buttonVariants({ variant: "coral", size: "cta" })}
          >
            <TranslatedText k="index.sig.cta" />
            <Icon name="arrow-right" />
          </Link>
        </Reveal>

        <PhotoFigure
          src="/images/trip-vinales.jpg"
          altKey="alt.fig.vinales"
          captionKey="index.fig.vinales.c"
          dark
        />
      </div>
    </section>
  );
}
