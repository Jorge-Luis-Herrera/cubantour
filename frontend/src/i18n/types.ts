import type { nl } from "./dictionaries/nl";

export type TranslationKey = keyof typeof nl;

export type Dictionary = Record<TranslationKey, string>;

export type PageKey =
  | "home"
  | "reis"
  | "excursies"
  | "duurzaam"
  | "overons"
  | "contact";

export type PageTitleKey = `${PageKey}.meta.title`;
export type PageDescriptionKey = `${PageKey}.meta.desc`;
