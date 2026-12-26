import Link from "next/link";

import { Icon } from "@/components/shared/icon";
import { LocalizedRichText } from "@/components/shared/localized-rich-text";
import { PhotoFigure } from "@/components/shared/photo-figure";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import { buttonVariants } from "@/components/ui/button";

export function ErwinBio() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container max-w-[900px]">
        <PhotoFigure
          src="/images/overons-boer.jpg"
          altKey="alt.fig.boer"
          captionKey="over.fig.boer.c"
          tall
        />

        <Reveal>
          <SectionHeading
            titleKey="over.erwin.title"
            leadKey="over.erwin.lead"
          />
        </Reveal>

        <Reveal>
          <p className="max-w-[68ch] text-ink-700">
            <TranslatedText k="over.erwin.text" />
          </p>
        </Reveal>

        <Reveal>
          <div className="mt-8 rounded-[20px] border border-line-soft border-l-[3px] border-l-brand-600 bg-cream-100 p-[clamp(24px,3vw,34px)] shadow-brand-sm transition-[transform,box-shadow] duration-[350ms] ease-brand hover:-translate-y-1 hover:shadow-brand-lg">
            <p className="text-[14.5px] leading-[1.9] text-ink-700">
              <LocalizedRichText k="over.erwin.bio" />
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className={buttonVariants({ variant: "navy", size: "cta" })}
          >
            <TranslatedText k="over.erwin.btn" />
            <Icon name="arrow-right" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
