import { LocalizedImage } from "@/components/shared/localized-image";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";
import { REIS_ETAPPES } from "@/lib/reis";
import { cn } from "@/lib/utils";

interface RoutePhoto {
  src: string;
  altKey: TranslationKey;
  captionKey: TranslationKey;
  delay: number;
}

const ROUTE_PHOTOS: ReadonlyArray<RoutePhoto> = [
  {
    src: "/images/dest-trinidad.jpg",
    altKey: "alt.dest.trinidad",
    captionKey: "reis.fig.trinidad.c",
    delay: 0,
  },
  {
    src: "/images/dest-santiago.jpg",
    altKey: "alt.dest.santiago",
    captionKey: "reis.fig.santiago.c",
    delay: 0.08,
  },
  {
    src: "/images/dest-varadero.jpg",
    altKey: "alt.dest.varadero",
    captionKey: "reis.fig.varadero.c",
    delay: 0.16,
  },
];

export function DayProgram() {
  return (
    <section className="relative z-1 py-[clamp(40px,6vw,72px)]">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrowKey="reis.prog.eyebrow"
            titleKey="reis.prog.title"
            leadKey="reis.prog.lead"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4.5 min-[640px]:grid-cols-2 min-[640px]:gap-5">
          {REIS_ETAPPES.map((etappe, index) => (
            <Reveal
              key={etappe.labelKey}
              delay={index * 0.03}
              className="h-full"
            >
              <article className="relative h-full overflow-hidden rounded-[20px] border border-line-soft bg-white p-[clamp(22px,2.6vw,30px)] shadow-brand-sm transition-[transform,box-shadow] duration-300 ease-brand hover:-translate-y-0.75 hover:shadow-brand-lg">
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-5.5 font-heading text-[2.2rem] leading-none font-extrabold text-brand-600 opacity-15"
                >
                  {etappe.day}
                </span>
                <div className="mb-2.5 text-[11.5px] font-bold tracking-[0.18em] text-brand-700 uppercase">
                  <TranslatedText k={etappe.labelKey} />
                </div>
                <h3 className={cn("mb-2 text-[1.45rem]")}>
                  <TranslatedText k={etappe.titleKey} />
                </h3>
                <p className="text-[15px] leading-[1.62] text-ink-700">
                  <TranslatedText k={etappe.textKey} />
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 min-[900px]:grid-cols-3">
          {ROUTE_PHOTOS.map((photo) => (
            <Reveal key={photo.src} delay={photo.delay}>
              <figure className="m-0">
                <div className="relative aspect-square overflow-hidden rounded-[20px] shadow-brand-lg">
                  <LocalizedImage
                    src={photo.src}
                    altKey={photo.altKey}
                    fill
                    sizes="(min-width: 900px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-center gap-2 text-center text-[13.5px] text-ink-500 italic">
                  <TranslatedText k={photo.captionKey} />
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
