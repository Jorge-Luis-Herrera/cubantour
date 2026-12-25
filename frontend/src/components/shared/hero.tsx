"use client";

import Image from "next/image";
import Link from "next/link";

import { useLanguage } from "@/components/providers/language-provider";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { RichText } from "@/components/shared/rich-text";
import { buttonVariants } from "@/components/ui/button";

interface HeroProps {
  kickerKey: "index.hero.kicker";
  titleHtmlKey: "index.hero.title";
  leadKey: "index.hero.lead";
  imageSrc: string;
  imageAltKey: "alt.hero.home";
  scrollTargetId?: string;
}

export function Hero({
  kickerKey,
  titleHtmlKey,
  leadKey,
  imageSrc,
  imageAltKey,
  scrollTargetId,
}: HeroProps) {
  const { t } = useLanguage();

  return (
    <section className="hero relative isolate flex min-h-[min(92svh,860px)] items-end overflow-hidden bg-navy-900 pt-[var(--header-h)]">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={imageSrc}
          alt={t(imageAltKey)}
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="hero-image animate-kenburns object-cover"
        />
      </div>
      <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container relative z-10 w-full pt-[clamp(40px,7vh,80px)] pb-[clamp(56px,9vh,110px)]">
        <Reveal>
          <p className="mb-[18px] inline-flex items-center gap-2.5 text-[12.5px] font-semibold tracking-[0.28em] text-gold-400 uppercase">
            {t(kickerKey)}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mb-[22px] max-w-[18ch] text-[clamp(2.35rem,5.4vw+1rem,4.4rem)] font-extrabold leading-[1.06] text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.35)] [&_em]:font-medium [&_em]:text-gold-400">
            <RichText html={t(titleHtmlKey)} />
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mb-[clamp(30px,4vh,44px)] max-w-[56ch] text-[clamp(1.02rem,1.5vw+0.8rem,1.22rem)] leading-[1.7] text-white/90">
            {t(leadKey)}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/reis"
              className={buttonVariants({ variant: "brand", size: "cta" })}
            >
              {t("index.hero.cta1")}
              <Icon name="arrow-right" />
            </Link>
            <Link
              href="/excursies"
              className={buttonVariants({
                variant: "brand-ghost",
                size: "cta",
              })}
            >
              {t("index.hero.cta2")}
            </Link>
          </div>
        </Reveal>
      </div>

      {scrollTargetId ? (
        <div className="absolute inset-x-0 bottom-[22px] z-[2] flex justify-center">
          <a
            href={`#${scrollTargetId}`}
            aria-label={t("a11y.skipHero")}
            className="animate-floaty text-white/75 transition-colors hover:text-white"
          >
            <Icon name="chevron-down" className="size-[22px]" />
          </a>
        </div>
      ) : null}
    </section>
  );
}
