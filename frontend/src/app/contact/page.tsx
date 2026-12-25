import type { Metadata } from "next";

import { CtaBand } from "@/components/shared/cta-band";
import { SectionHeading } from "@/components/shared/section-heading";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("contact");

export default function ContactPage() {
  return (
    <main id="main">
      <section className="pt-[calc(var(--header-h)+48px)] pb-[clamp(64px,9vw,112px)]">
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrowKey="contact.eyebrow"
            titleKey="contact.title"
            leadKey="contact.lead"
          />
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
