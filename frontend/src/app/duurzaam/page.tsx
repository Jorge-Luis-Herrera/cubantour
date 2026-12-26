import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { CarbonCredits } from "@/components/pages/duurzaam/carbon-credits";
import { DuurzaamAwareness } from "@/components/pages/duurzaam/duurzaam-awareness";
import { FaqSection } from "@/components/pages/duurzaam/faq-section";
import { StepsSection } from "@/components/pages/duurzaam/steps-section";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("duurzaam");

export default async function DuurzaamPage() {
  "use cache";
  cacheLife("max");
  cacheTag("pages", "page:duurzaam");

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHero
        kickerKey="dur.hero.kicker"
        titleKey="dur.hero.title"
        leadKey="dur.hero.lead"
        imageSrc="/images/hero-duurzaam.jpg"
        imageAltKey="alt.hero.dur"
        breadcrumbLabelKey="nav.dur"
      />
      <StepsSection />
      <CarbonCredits />
      <DuurzaamAwareness />
      <FaqSection />
      <CtaBand />
    </main>
  );
}
