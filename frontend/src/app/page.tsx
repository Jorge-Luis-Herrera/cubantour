import type { Metadata } from "next";

import { CtaBand } from "@/components/shared/cta-band";
import { Hero } from "@/components/shared/hero";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("home");

export default function HomePage() {
  return (
    <main id="main">
      <Hero
        kickerKey="index.hero.kicker"
        titleHtmlKey="index.hero.title"
        leadKey="index.hero.lead"
        imageSrc="/images/hero-vinales.jpg"
        imageAltKey="alt.hero.home"
      />
      <CtaBand />
    </main>
  );
}
