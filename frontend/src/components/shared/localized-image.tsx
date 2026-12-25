"use client";

import Image, { type ImageProps } from "next/image";

import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/types";

type LocalizedImageProps = Omit<ImageProps, "alt"> & {
  altKey: TranslationKey;
};

/** next/image leaf that resolves its translated alt text from the language context. */
export function LocalizedImage({ altKey, ...props }: LocalizedImageProps) {
  const { t } = useLanguage();
  return <Image alt={t(altKey)} {...props} />;
}
