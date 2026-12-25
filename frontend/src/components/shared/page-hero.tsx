"use client";

import Image from "next/image";
import Link from "next/link";

import { useLanguage } from "@/components/providers/language-provider";
import { Icon } from "@/components/shared/icon";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { TranslationKey } from "@/i18n/types";

interface PageHeroProps {
  kickerKey: TranslationKey;
  titleKey: TranslationKey;
  leadKey: TranslationKey;
  imageSrc: string;
  imageAltKey: TranslationKey;
  breadcrumbLabelKey: TranslationKey;
}

export function PageHero({
  kickerKey,
  titleKey,
  leadKey,
  imageSrc,
  imageAltKey,
  breadcrumbLabelKey,
}: PageHeroProps) {
  const { t } = useLanguage();

  return (
    <section className="pagehero relative isolate flex min-h-[min(58svh,560px)] items-end overflow-hidden bg-navy-900 pt-[var(--header-h)]">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={imageSrc}
          alt={t(imageAltKey)}
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="pagehero-image animate-kenburns object-cover"
        />
      </div>
      <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container relative z-10 w-full pb-[clamp(44px,7vh,84px)]">
        <Breadcrumb className="mb-4">
          <BreadcrumbList className="flex-wrap items-center gap-1.5 text-[13px] text-white/66">
            <BreadcrumbItem>
              <BreadcrumbLink
                render={<Link href="/" />}
                className="text-white/85 no-underline transition-colors hover:text-gold-400"
              >
                {t("breadcrumb.home")}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <Icon name="chevron-right" className="size-3 opacity-70" />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="font-medium text-gold-400">
                {t(breadcrumbLabelKey)}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <p className="mb-[18px] inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.28em] text-gold-400">
          {t(kickerKey)}
        </p>
        <h1 className="mb-[22px] max-w-[20ch] text-[clamp(2rem,4.6vw+0.8rem,3.6rem)] font-extrabold leading-[1.06] text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.35)]">
          {t(titleKey)}
        </h1>
        <p className="mt-2.5 max-w-[62ch] text-[clamp(1rem,1.4vw+0.75rem,1.16rem)] leading-[1.7] text-white/90">
          {t(leadKey)}
        </p>
      </div>
    </section>
  );
}
