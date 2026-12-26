import type { Metadata } from "next";

import { ContactSection } from "@/components/pages/contact/contact-section";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata("contact");

export default function ContactPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <ContactSection />
    </main>
  );
}
