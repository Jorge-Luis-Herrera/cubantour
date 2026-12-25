import type { Lang } from "../config";
import type { Dictionary, TranslationKey } from "../types";
import { en } from "./en";
import { es } from "./es";
import { it } from "./it";
import { nl } from "./nl";

export const dictionaries: Record<Lang, Dictionary> = {
  nl,
  es,
  en,
  it,
};

export function translate(lang: Lang, key: TranslationKey): string {
  return dictionaries[lang][key] ?? nl[key] ?? key;
}

export type { Dictionary, TranslationKey } from "../types";
