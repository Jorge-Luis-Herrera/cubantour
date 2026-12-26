import { ContactDetails } from "@/components/pages/contact/contact-details";
import { ContactForm } from "@/components/pages/contact/contact-form";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function ContactSection() {
  return (
    <section className="relative z-[1] pt-[calc(var(--header-h)+48px)] pb-[clamp(64px,9vw,112px)]">
      <div className="container">
        <Reveal>
          <SectionHeading
            as="h1"
            eyebrowKey="contact.eyebrow"
            titleKey="contact.title"
            leadKey="contact.lead"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-7 min-[900px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] min-[900px]:items-start">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactDetails />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
