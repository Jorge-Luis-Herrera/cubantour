import Link from "next/link";

import { CubaMap } from "@/components/shared/cuba-map";
import { Icon } from "@/components/shared/icon";
import { LocalizedImage } from "@/components/shared/localized-image";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import type { TranslationKey } from "@/i18n/types";

interface Destination {
  imageSrc: string;
  altKey: TranslationKey;
  label: string;
  href: string;
}

const DESTINATIONS: ReadonlyArray<Destination> = [
  {
    imageSrc: "/images/dest-habana.jpg",
    altKey: "alt.dest.habana",
    label: "La Habana",
    href: "/excursies",
  },
  {
    imageSrc: "/images/dest-vinales.jpg",
    altKey: "alt.dest.vinales",
    label: "Viñales",
    href: "/excursies",
  },
  {
    imageSrc: "/images/dest-zapata.jpg",
    altKey: "alt.dest.zapata",
    label: "Zapata",
    href: "/excursies",
  },
  {
    imageSrc: "/images/dest-giron.jpg",
    altKey: "alt.dest.giron",
    label: "Playa Girón",
    href: "/excursies",
  },
  {
    imageSrc: "/images/dest-trinidad.jpg",
    altKey: "alt.dest.trinidad",
    label: "Trinidad",
    href: "/reis",
  },
  {
    imageSrc: "/images/dest-sierra.jpg",
    altKey: "alt.dest.sierra",
    label: "Sierra Maestra",
    href: "/excursies",
  },
  {
    imageSrc: "/images/dest-santiago.jpg",
    altKey: "alt.dest.santiago",
    label: "Santiago",
    href: "/reis",
  },
  {
    imageSrc: "/images/dest-varadero.jpg",
    altKey: "alt.dest.varadero",
    label: "Varadero",
    href: "/reis",
  },
];

export function IslandSection() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrowKey="index.island.eyebrow"
            titleKey="index.island.title"
            leadKey="index.island.lead"
          />
        </Reveal>

        <div className="grid grid-cols-2 gap-3.5 min-[560px]:grid-cols-3 min-[900px]:grid-cols-4 min-[900px]:gap-4">
          {DESTINATIONS.map((destination, index) => (
            <Reveal
              key={destination.label}
              delay={index * 0.04}
              className="aspect-square"
            >
              <Link
                href={destination.href}
                className="group relative isolate flex h-full w-full items-end overflow-hidden rounded-[14px] no-underline after:absolute after:inset-0 after:z-[-10] after:bg-[linear-gradient(180deg,transparent_42%,rgba(6,46,35,0.82)_100%)] after:content-['']"
              >
                <LocalizedImage
                  src={destination.imageSrc}
                  altKey={destination.altKey}
                  fill
                  sizes="(min-width: 900px) 25vw, (min-width: 560px) 33vw, 50vw"
                  className="z-[-20] object-cover transition-transform duration-[550ms] ease-brand group-hover:scale-[1.06]"
                />
                <span className="relative z-0 flex items-center gap-2 px-4 py-3.5 text-[14.5px] font-semibold tracking-[0.01em] text-white">
                  <Icon name="pin" className="size-4 text-gold-400" />
                  {destination.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <CubaMap />
      </div>
    </section>
  );
}
