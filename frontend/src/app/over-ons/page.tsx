import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { ErwinBio } from "@/components/pages/over-ons/erwin-bio";
import { OverOnsValues } from "@/components/pages/over-ons/over-ons-values";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("overons");

export default async function OverOnsPage() {
  "use cache";
  cacheLife("max");
  cacheTag("pages", "page:overons");

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHero
        kickerKey="over.hero.kicker"
        titleKey="over.hero.title"
        leadKey="over.hero.lead"
        imageSrc="/images/hero-overons.jpg"
        imageAltKey="alt.hero.over"
        breadcrumbLabelKey="nav.about"
      />
      <ErwinBio />
      <OverOnsValues />
      <CtaBand />
    </main>
  );
}
