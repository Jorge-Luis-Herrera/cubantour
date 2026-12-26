import Link from "next/link";

import { Icon } from "@/components/shared/icon";
import { PhotoFigure } from "@/components/shared/photo-figure";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import { buttonVariants } from "@/components/ui/button";
import { REIS_ETAPPES } from "@/lib/reis";
import { cn } from "@/lib/utils";

export function SignatureTrip() {
  return (
    <section className="section-dark relative overflow-hidden py-[clamp(72px,10vw,128px)]">
      <div className="container max-w-225">
        <Reveal>
          <SectionHeading
            dark
            eyebrowKey="index.sig.eyebrow"
            titleKey="index.sig.title"
            leadKey="index.sig.lead"
          />
        </Reveal>

        <div className="relative mt-2 before:absolute before:top-2.5 before:bottom-2.5 before:left-5.25 before:w-0.5 before:bg-[linear-gradient(180deg,rgba(251,191,36,0.55),rgba(251,191,36,0.12))] before:content-['']">
          {REIS_ETAPPES.map((item, index) => (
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
                className="z-1 flex size-11 items-center justify-center rounded-full border border-gold-400/35 bg-gold-400/12 text-sm font-bold text-gold-400"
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
                <p className="text-[14.5px] leading-[1.62] text-white/85">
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
