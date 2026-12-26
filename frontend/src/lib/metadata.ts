import type { Metadata } from "next";

import { LOCALES } from "@/i18n/config";
import { nl } from "@/i18n/dictionaries/nl";
import type {
  PageDescriptionKey,
  PageKey,
  PageTitleKey,
  TranslationKey,
} from "@/i18n/types";
import { PAGE_PATHS, SITE_NAME, SITE_URL } from "@/lib/site";

interface OgImage {
  src: string;
  width: number;
  height: number;
  altKey: TranslationKey;
}

const OG_IMAGES: Record<PageKey, OgImage> = {
  home: {
    src: "/images/hero-vinales.jpg",
    width: 1100,
    height: 687,
    altKey: "alt.hero.home",
  },
  reis: {
    src: "/images/hero-reis.jpg",
    width: 1600,
    height: 1000,
    altKey: "alt.hero.reis",
  },
  excursies: {
    src: "/images/hero-excursies.jpg",
    width: 1209,
    height: 756,
    altKey: "alt.hero.exc",
  },
  duurzaam: {
    src: "/images/hero-duurzaam.jpg",
    width: 1600,
    height: 1000,
    altKey: "alt.hero.dur",
  },
  overons: {
    src: "/images/hero-overons.jpg",
    width: 1600,
    height: 1000,
    altKey: "alt.hero.over",
  },
  contact: {
    src: "/images/hero-overons.jpg",
    width: 1600,
    height: 1000,
    altKey: "alt.hero.over",
  },
};

export function buildPageMetadata(pageKey: PageKey): Metadata {
  const title = nl[`${pageKey}.meta.title` as PageTitleKey];
  const description = nl[`${pageKey}.meta.desc` as PageDescriptionKey];
  const path = PAGE_PATHS[pageKey];
  const image = OG_IMAGES[pageKey];
  const imageAlt = nl[image.altKey];

  const languages = {
    nl: `${path}?lang=nl`,
    es: `${path}?lang=es`,
    en: `${path}?lang=en`,
    it: `${path}?lang=it`,
    "x-default": path,
  };

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages,
    },
    openGraph: {
      type: "website",
      locale: LOCALES.nl,
      alternateLocale: [LOCALES.es, LOCALES.en, LOCALES.it],
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [
        {
          url: image.src,
          width: image.width,
          height: image.height,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: image.src,
          alt: imageAlt,
        },
      ],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: nl["home.meta.title"],
    template: "%s",
  },
  description: nl["home.meta.desc"],
  applicationName: SITE_NAME,
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const travelAgencyJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  description:
    "Duurzame excursies en groepsreizen door Cuba met reisleider Erwin Alfonso Yerdys.",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  image: `${SITE_URL}/images/hero-vinales.jpg`,
  founder: {
    "@type": "Person",
    name: "Erwin Alfonso Yerdys",
    jobTitle: "Reisleider & oprichter",
  },
  telephone: "+31685813815",
  email: "info@solutionsforcarbon.com",
  address: {
    "@type": "PostalAddress",
    addressCountry: "NL",
    addressLocality: "Nederland",
  },
  areaServed: {
    "@type": "Country",
    name: "Cuba",
  },
  knowsLanguage: ["nl", "es", "en", "it"],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+31685813815",
    email: "info@solutionsforcarbon.com",
    contactType: "customer service",
    availableLanguage: ["Nederlands", "Español", "English", "Italiano"],
  },
};
