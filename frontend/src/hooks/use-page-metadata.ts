"use client";

import { useEffect } from "react";

import { useLanguage } from "@/components/providers/language-provider";
import { LOCALES } from "@/i18n/config";
import type { PageDescriptionKey, PageKey, PageTitleKey } from "@/i18n/types";

/**
 * Keeps document title, meta description and og:locale in sync with the
 * active language. Server-rendered metadata remains the Dutch default for SEO.
 */
export function usePageMetadata(pageKey: PageKey): void {
  const { lang, t } = useLanguage();

  useEffect(() => {
    document.title = t(`${pageKey}.meta.title` as PageTitleKey);

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        t(`${pageKey}.meta.desc` as PageDescriptionKey),
      );
    }

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute("content", LOCALES[lang]);
    }
  }, [lang, pageKey, t]);
}
