"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  DEFAULT_LANG,
  isLang,
  LANG_STORAGE_KEY,
  type Lang,
} from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import type { TranslationKey } from "@/i18n/types";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectLanguage(): Lang {
  try {
    const queryLang = new URLSearchParams(window.location.search).get("lang");
    if (isLang(queryLang)) return queryLang;
  } catch {
    // Ignore malformed URLs and continue with the next detection step.
  }

  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // Storage may be unavailable (private mode / restricted browsers).
  }

  const browserLang = (window.navigator.language || DEFAULT_LANG)
    .slice(0, 2)
    .toLowerCase();
  return isLang(browserLang) ? browserLang : DEFAULT_LANG;
}

function persistLang(lang: Lang) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage write failures.
  }
}

function syncUrlLang(lang: Lang) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState(window.history.state, "", url.toString());
  } catch {
    // Ignore URL update failures.
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  const applyLang = useCallback((next: Lang, options: { syncUrl: boolean }) => {
    setLangState(next);
    document.documentElement.lang = next;
    persistLang(next);
    if (options.syncUrl) syncUrlLang(next);
  }, []);

  const setLang = useCallback(
    (next: Lang) => {
      if (!isLang(next)) return;
      applyLang(next, { syncUrl: true });
    },
    [applyLang],
  );

  useEffect(() => {
    const detected = detectLanguage();
    applyLang(detected, { syncUrl: false });

    try {
      const url = new URL(window.location.href);
      if (!url.searchParams.get("lang") && detected !== DEFAULT_LANG) {
        url.searchParams.set("lang", detected);
        window.history.replaceState(window.history.state, "", url.toString());
      }
    } catch {
      // Ignore URL update failures.
    }
  }, [applyLang]);

  const t = useCallback(
    (key: TranslationKey) =>
      dictionaries[lang][key] ?? dictionaries[DEFAULT_LANG][key] ?? key,
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
