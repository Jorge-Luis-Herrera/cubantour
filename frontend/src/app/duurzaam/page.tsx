import type { Metadata } from "next";

import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("duurzaam");

export default function DuurzaamPage() {
  return (
    <main id="main">
      <PageHero
        kickerKey="dur.hero.kicker"
        titleKey="dur.hero.title"
        leadKey="dur.hero.lead"
        imageSrc="/images/hero-duurzaam.jpg"
        imageAltKey="alt.hero.dur"
        breadcrumbLabelKey="nav.dur"
      />
      <CtaBand />
    </main>
  );
}
