import type { Metadata } from "next";

import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("reis");

export default function ReisPage() {
  return (
    <main id="main">
      <PageHero
        kickerKey="reis.hero.kicker"
        titleKey="reis.hero.title"
        leadKey="reis.hero.lead"
        imageSrc="/images/hero-reis.jpg"
        imageAltKey="alt.hero.reis"
        breadcrumbLabelKey="nav.reis"
      />
      <CtaBand />
    </main>
  );
}
