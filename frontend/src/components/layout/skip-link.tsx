"use client";

import { useLanguage } from "@/components/providers/language-provider";

export function SkipLink() {
  const { t } = useLanguage();

  return (
    <a href="#main" className="skip-link">
      {t("skip.link")}
    </a>
  );
}
