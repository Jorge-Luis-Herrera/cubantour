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
    const nextTitle = t(`${pageKey}.meta.title` as PageTitleKey);
    const nextDescription = t(`${pageKey}.meta.desc` as PageDescriptionKey);
    const nextLocale = LOCALES[lang];

    const applyMeta = () => {
      if (document.title !== nextTitle) {
        document.title = nextTitle;
      }

      const description = document.querySelector('meta[name="description"]');
      if (
        description &&
        description.getAttribute("content") !== nextDescription
      ) {
        description.setAttribute("content", nextDescription);
      }

      const ogLocale = document.querySelector('meta[property="og:locale"]');
      if (ogLocale && ogLocale.getAttribute("content") !== nextLocale) {
        ogLocale.setAttribute("content", nextLocale);
      }
    };

    applyMeta();

    // Next.js's static metadata can finish hydrating after our first effect
    // and reset the head title; observe the title so the active language wins.
    const observer = new MutationObserver(applyMeta);
    const titleElement = document.head.querySelector("title");
    if (titleElement) {
      observer.observe(titleElement, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    }
    observer.observe(document.head, { childList: true });

    return () => observer.disconnect();
  }, [lang, pageKey, t]);
}
