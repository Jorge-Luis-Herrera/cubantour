import { ArrowLink } from "@/components/shared/arrow-link";
import { CubaMap } from "@/components/shared/cuba-map";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";

export function ReisRoute() {
  return (
    <section className="relative z-1 py-[clamp(40px,6vw,72px)]">
      <div className="container max-w-225">
        <Reveal>
          <SectionHeading
            eyebrowKey="reis.route.eyebrow"
            titleKey="reis.route.title"
            leadKey="reis.route.lead"
          />
        </Reveal>

        <Reveal>
          <p className="max-w-[68ch] text-ink-700">
            <TranslatedText k="reis.route.text" />
          </p>
        </Reveal>

        <Reveal className="mt-6">
          <ArrowLink href="/duurzaam" labelKey="reis.route.link" />
        </Reveal>

        <CubaMap />
      </div>
    </section>
  );
}
