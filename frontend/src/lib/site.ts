import type { PageKey, TranslationKey } from "@/i18n/types";

export const SITE_NAME = "Cuba Yerdys Tour";
export const SITE_URL = "https://www.cubayerdystour.com";

export interface NavItem {
  href: string;
  pageKey: PageKey;
  labelKey: TranslationKey;
}

export const NAV_ITEMS: ReadonlyArray<NavItem> = [
  { href: "/", pageKey: "home", labelKey: "nav.home" },
  { href: "/reis", pageKey: "reis", labelKey: "nav.reis" },
  { href: "/excursies", pageKey: "excursies", labelKey: "nav.exc" },
  { href: "/duurzaam", pageKey: "duurzaam", labelKey: "nav.dur" },
  { href: "/over-ons", pageKey: "overons", labelKey: "nav.about" },
  { href: "/contact", pageKey: "contact", labelKey: "nav.contact" },
];

export const CONTACT = {
  name: "Erwin Alfonso Yerdys",
  phoneDisplay: "+31 6 85813815",
  phoneHref: "tel:+31685813815",
  email: "info@solutionsforcarbon.com",
  emailHref: "mailto:info@solutionsforcarbon.com",
  whatsappUrl: "https://wa.me/31685813815",
  website: "www.cubayerdystour.com",
  kvk: "KVK-42142697",
} as const;

export const PAGE_PATHS: Record<PageKey, string> = {
  home: "/",
  reis: "/reis",
  excursies: "/excursies",
  duurzaam: "/duurzaam",
  overons: "/over-ons",
  contact: "/contact",
};
