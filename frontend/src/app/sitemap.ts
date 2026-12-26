import type { MetadataRoute } from "next";

import { SUPPORTED_LANGS } from "@/i18n/config";
import type { PageKey } from "@/i18n/types";
import { PAGE_OG_IMAGES } from "@/lib/metadata";
import { PAGE_PATHS } from "@/lib/site";
import { SITE_URL } from "@/lib/site-url";

const LAST_MODIFIED = new Date("2026-12-26T00:00:00.000Z");

const ROUTES: ReadonlyArray<{
  pageKey: PageKey;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { pageKey: "home", changeFrequency: "monthly", priority: 1 },
  { pageKey: "reis", changeFrequency: "monthly", priority: 0.9 },
  { pageKey: "excursies", changeFrequency: "monthly", priority: 0.8 },
  { pageKey: "duurzaam", changeFrequency: "monthly", priority: 0.7 },
  { pageKey: "overons", changeFrequency: "monthly", priority: 0.6 },
  { pageKey: "contact", changeFrequency: "monthly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ pageKey, changeFrequency, priority }) => {
    const path = PAGE_PATHS[pageKey];
    const url = new URL(path, SITE_URL).toString();
    const languages = Object.fromEntries(
      SUPPORTED_LANGS.map((lang) => [lang, `${url}?lang=${lang}`]),
    );

    return {
      url,
      lastModified: LAST_MODIFIED,
      changeFrequency,
      priority,
      images: [new URL(PAGE_OG_IMAGES[pageKey].src, SITE_URL).toString()],
      alternates: {
        languages: {
          ...languages,
          "x-default": url,
        },
      },
    };
  });
}
