import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { AvailabilityCta } from "@/components/pages/reis/availability-cta";
import { DayProgram } from "@/components/pages/reis/day-program";
import { ReisIncluded } from "@/components/pages/reis/reis-included";
import { ReisRoute } from "@/components/pages/reis/reis-route";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("reis");

export default async function ReisPage() {
  "use cache";
  cacheLife("max");
  cacheTag("pages", "page:reis");

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHero
        kickerKey="reis.hero.kicker"
        titleKey="reis.hero.title"
        leadKey="reis.hero.lead"
        imageSrc="/images/hero-reis.jpg"
        imageAltKey="alt.hero.reis"
        breadcrumbLabelKey="nav.reis"
      />
      <AvailabilityCta />
      <DayProgram />
      <ReisIncluded />
      <ReisRoute />
      <CtaBand />
    </main>
  );
}
