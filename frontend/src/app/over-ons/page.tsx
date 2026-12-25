import type { Metadata } from "next";

import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("overons");

export default function OverOnsPage() {
  return (
    <main id="main">
      <PageHero
        kickerKey="over.hero.kicker"
        titleKey="over.hero.title"
        leadKey="over.hero.lead"
        imageSrc="/images/hero-overons.jpg"
        imageAltKey="alt.hero.over"
        breadcrumbLabelKey="nav.about"
      />
      <CtaBand />
    </main>
  );
}
