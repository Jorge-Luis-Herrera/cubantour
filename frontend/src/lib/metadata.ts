import type { Metadata } from "next";

import { LOCALES } from "@/i18n/config";
import { nl } from "@/i18n/dictionaries/nl";
import type {
  PageDescriptionKey,
  PageKey,
  PageTitleKey,
  TranslationKey,
} from "@/i18n/types";
import { PAGE_PATHS, SITE_NAME } from "@/lib/site";
import { SITE_URL } from "@/lib/site-url";

export interface OgImage {
  src: string;
  width: number;
  height: number;
  altKey: TranslationKey;
}

export const PAGE_OG_IMAGES: Record<PageKey, OgImage> = {
  home: {
    src: "/og/og-home.jpg",
    width: 1200,
    height: 630,
    altKey: "alt.hero.home",
  },
  reis: {
    src: "/og/og-reis.jpg",
    width: 1200,
    height: 630,
    altKey: "alt.hero.reis",
  },
  excursies: {
    src: "/og/og-excursies.jpg",
    width: 1200,
    height: 630,
    altKey: "alt.hero.exc",
  },
  duurzaam: {
    src: "/og/og-duurzaam.jpg",
    width: 1200,
    height: 630,
    altKey: "alt.hero.dur",
  },
  overons: {
    src: "/og/og-overons.jpg",
    width: 1200,
    height: 630,
    altKey: "alt.hero.over",
  },
  contact: {
    src: "/og/og-overons.jpg",
    width: 1200,
    height: 630,
    altKey: "alt.hero.over",
  },
};

export function buildPageMetadata(pageKey: PageKey): Metadata {
  const title = nl[`${pageKey}.meta.title` as PageTitleKey];
  const description = nl[`${pageKey}.meta.desc` as PageDescriptionKey];
  const path = PAGE_PATHS[pageKey];
  const image = PAGE_OG_IMAGES[pageKey];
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
          type: "image/jpeg",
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
          type: "image/jpeg",
          width: image.width,
          height: image.height,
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
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      {
        url: "/icons/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/icons/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/icons/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: nl["home.meta.desc"],
      inLanguage: ["nl", "es", "en", "it"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "TravelAgency",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      description:
        "Duurzame excursies en groepsreizen door Cuba met reisleider Erwin Alfonso Yerdys.",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icons/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og/og-home.jpg`,
        width: 1200,
        height: 630,
      },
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
    },
  ],
};
