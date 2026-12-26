import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ValuesGrid } from "@/components/shared/values-grid";

export function HowWeTravel() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container max-w-[900px]">
        <Reveal>
          <SectionHeading
            eyebrowKey="index.how.eyebrow"
            titleKey="index.how.title"
            leadKey="index.how.lead"
          />
        </Reveal>

        <ValuesGrid />
      </div>
    </section>
  );
}
