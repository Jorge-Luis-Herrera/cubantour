import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { ContactSection } from "@/components/pages/contact/contact-section";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("contact");

export default async function ContactPage() {
  "use cache";
  cacheLife("max");
  cacheTag("pages", "page:contact");

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <ContactSection />
    </main>
  );
}
