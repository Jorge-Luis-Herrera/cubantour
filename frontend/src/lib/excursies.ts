import type { TranslationKey } from "@/i18n/types";

export interface Excursie {
  imageSrc: string;
  altKey: TranslationKey;
  badgeKey: TranslationKey;
  metaKey: TranslationKey;
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

export const EXCURSIES: ReadonlyArray<Excursie> = [
  {
    imageSrc: "/images/exc-vinales.jpg",
    altKey: "alt.exc.1",
    badgeKey: "exc.badge.1d",
    metaKey: "exc.1m",
    titleKey: "exc.1h",
    textKey: "exc.1p",
  },
  {
    imageSrc: "/images/exc-mangrove.jpg",
    altKey: "alt.exc.2",
    badgeKey: "exc.badge.1d",
    metaKey: "exc.2m",
    titleKey: "exc.2h",
    textKey: "exc.2p",
  },
  {
    imageSrc: "/images/exc-coral.jpg",
    altKey: "alt.exc.3",
    badgeKey: "exc.badge.1d",
    metaKey: "exc.3m",
    titleKey: "exc.3h",
    textKey: "exc.3p",
  },
  {
    imageSrc: "/images/exc-habana.jpg",
    altKey: "alt.exc.4",
    badgeKey: "exc.badge.half",
    metaKey: "exc.4m",
    titleKey: "exc.4h",
    textKey: "exc.4p",
  },
  {
    imageSrc: "/images/exc-sierra.jpg",
    altKey: "alt.exc.5",
    badgeKey: "exc.badge.2d",
    metaKey: "exc.5m",
    titleKey: "exc.5h",
    textKey: "exc.5p",
  },
  {
    imageSrc: "/images/exc-koffie.jpg",
    altKey: "alt.exc.6",
    badgeKey: "exc.badge.1d",
    metaKey: "exc.6m",
    titleKey: "exc.6h",
    textKey: "exc.6p",
  },
];
