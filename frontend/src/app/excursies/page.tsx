import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { CustomProgram } from "@/components/pages/excursies/custom-program";
import { ExcursionsGrid } from "@/components/pages/excursies/excursions-grid";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("excursies");

export default async function ExcursiesPage() {
  "use cache";
  cacheLife("max");
  cacheTag("pages", "page:excursies");

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHero
        kickerKey="excp.hero.kicker"
        titleKey="excp.hero.title"
        leadKey="excp.hero.lead"
        imageSrc="/images/hero-excursies.jpg"
        imageAltKey="alt.hero.exc"
        breadcrumbLabelKey="nav.exc"
      />
      <ExcursionsGrid />
      <CustomProgram />
      <CtaBand />
    </main>
  );
}
