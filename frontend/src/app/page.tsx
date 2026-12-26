import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { AwarenessSection } from "@/components/pages/home/awareness-section";
import { ExcursionsPreview } from "@/components/pages/home/excursions-preview";
import { HowWeTravel } from "@/components/pages/home/how-we-travel";
import { IslandSection } from "@/components/pages/home/island-section";
import { SignatureTrip } from "@/components/pages/home/signature-trip";
import { StatsBand } from "@/components/pages/home/stats-band";
import { CtaBand } from "@/components/shared/cta-band";
import { Hero } from "@/components/shared/hero";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("home");

export default async function HomePage() {
  "use cache";
  cacheLife("max");
  cacheTag("pages", "page:home");

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero
        kickerKey="index.hero.kicker"
        titleHtmlKey="index.hero.title"
        leadKey="index.hero.lead"
        imageSrc="/images/hero-vinales.jpg"
        imageAltKey="alt.hero.home"
        scrollTargetId="stats"
      />
      <StatsBand />
      <HowWeTravel />
      <SignatureTrip />
      <ExcursionsPreview />
      <AwarenessSection />
      <IslandSection />
      <CtaBand />
    </main>
  );
}
