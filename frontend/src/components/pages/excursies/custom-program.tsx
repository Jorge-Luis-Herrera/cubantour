import Link from "next/link";

import { Icon } from "@/components/shared/icon";
import { PhotoFigure } from "@/components/shared/photo-figure";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import { buttonVariants } from "@/components/ui/button";

export function CustomProgram() {
  return (
    <section className="relative z-[1] py-[clamp(40px,6vw,72px)]">
      <div className="container max-w-[900px]">
        <Reveal>
          <SectionHeading
            eyebrowKey="excp.custom.eyebrow"
            titleKey="excp.custom.title"
            leadKey="excp.custom.lead"
          />
        </Reveal>

        <Reveal className="flex justify-center">
          <Link
            href="/contact"
            className={buttonVariants({ variant: "navy", size: "cta" })}
          >
            <TranslatedText k="excp.custom.btn" />
            <Icon name="arrow-right" />
          </Link>
        </Reveal>

        <PhotoFigure
          src="/images/opmaat-boer.jpg"
          altKey="alt.fig.opmaat"
          captionKey="excp.fig.opmaat.c"
          tall
        />
      </div>
    </section>
  );
}
