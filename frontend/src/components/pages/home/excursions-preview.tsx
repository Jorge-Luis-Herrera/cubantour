import { ArrowLink } from "@/components/shared/arrow-link";
import { ExcursionCard } from "@/components/shared/excursion-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { EXCURSIES } from "@/lib/excursies";

export function ExcursionsPreview() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container">
        <div className="max-w-[900px]">
          <Reveal>
            <SectionHeading
              eyebrowKey="index.excprev.eyebrow"
              titleKey="index.excprev.title"
              leadKey="index.excprev.lead"
            />
          </Reveal>
          <Reveal>
            <ArrowLink href="/excursies" labelKey="index.excprev.link" />
          </Reveal>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 min-[900px]:grid-cols-2 min-[900px]:gap-6">
          {EXCURSIES.slice(0, 4).map((excursion, index) => (
            <ExcursionCard
              key={excursion.titleKey}
              {...excursion}
              href="/contact"
              delay={index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
