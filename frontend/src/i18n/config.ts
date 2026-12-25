export const SUPPORTED_LANGS = ["nl", "es", "en", "it"] as const;

export type Lang = (typeof SUPPORTED_LANGS)[number];

export const DEFAULT_LANG: Lang = "nl";

export const LANG_STORAGE_KEY = "cyt-lang";

export const LOCALES: Record<Lang, string> = {
  nl: "nl_NL",
  es: "es_ES",
  en: "en_GB",
  it: "it_IT",
};

export const LANGUAGE_NAMES: Record<Lang, string> = {
  nl: "Nederlands",
  es: "Español",
  en: "English",
  it: "Italiano",
};

export function isLang(value: unknown): value is Lang {
  return (
    typeof value === "string" &&
    (SUPPORTED_LANGS as readonly string[]).includes(value)
  );
}
