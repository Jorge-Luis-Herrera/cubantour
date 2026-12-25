"use client";

import type { ElementType } from "react";

import { useLanguage } from "@/components/providers/language-provider";
import { RichText } from "@/components/shared/rich-text";
import type { TranslationKey } from "@/i18n/types";

interface LocalizedRichTextProps {
  k: TranslationKey;
  as?: ElementType;
  className?: string;
}

/** Client leaf for the few trusted dictionary values containing simple inline HTML. */
export function LocalizedRichText({
  k,
  as,
  className,
}: LocalizedRichTextProps) {
  const { t } = useLanguage();
  return <RichText html={t(k)} as={as} className={className} />;
}
