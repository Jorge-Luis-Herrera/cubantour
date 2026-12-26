import type { MetadataRoute } from "next";

import { nl } from "@/i18n/dictionaries/nl";
import { SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Cuba Yerdys",
    description: nl["home.meta.desc"],
    start_url: "/",
    display: "standalone",
    background_color: "#fdf8f0",
    theme_color: "#064e3b",
    lang: "nl",
    dir: "ltr",
    categories: ["travel", "lifestyle"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
