"use client";

import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/types";

/**
 * Small client leaf that renders a single translated string.
 * Keeps surrounding layout/structure in Server Components.
 */
export function TranslatedText({ k }: { k: TranslationKey }) {
  const { t } = useLanguage();
  return <>{t(k)}</>;
}
