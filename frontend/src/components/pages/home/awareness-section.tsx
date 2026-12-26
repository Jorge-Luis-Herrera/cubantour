import { ArrowLink } from "@/components/shared/arrow-link";
import { AwarenessItems } from "@/components/shared/awareness-items";
import { PhotoFigure } from "@/components/shared/photo-figure";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function AwarenessSection() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container max-w-[900px]">
        <PhotoFigure
          src="/images/bewust-coraal.jpg"
          altKey="alt.fig.coral"
          captionKey="index.bew.fig.c"
          tall
        />

        <Reveal>
          <SectionHeading
            eyebrowKey="index.bew.eyebrow"
            titleKey="index.bew.title"
            leadKey="index.bew.lead"
          />
        </Reveal>

        <AwarenessItems />

        <Reveal className="mt-7">
          <ArrowLink href="/duurzaam" labelKey="index.bew.link" />
        </Reveal>
      </div>
    </section>
  );
}
