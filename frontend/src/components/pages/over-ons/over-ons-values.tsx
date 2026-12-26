import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ValuesGrid } from "@/components/shared/values-grid";

export function OverOnsValues() {
  return (
    <section className="relative z-[1] py-[clamp(40px,6vw,72px)]">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrowKey="over.values.eyebrow"
            titleKey="over.values.title"
            leadKey="over.values.lead"
          />
        </Reveal>

        <ValuesGrid />
      </div>
    </section>
  );
}
