import { AwarenessItems } from "@/components/shared/awareness-items";
import { PhotoFigure } from "@/components/shared/photo-figure";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function DuurzaamAwareness() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container max-w-[900px]">
        <Reveal>
          <SectionHeading
            eyebrowKey="dur.aware.eyebrow"
            titleKey="dur.aware.title"
          />
        </Reveal>

        <AwarenessItems />

        <PhotoFigure
          className="mt-11"
          src="/images/bewust-coraal.jpg"
          altKey="alt.fig.coral"
          captionKey="dur.fig.coral.c"
          tall
        />
      </div>
    </section>
  );
}
