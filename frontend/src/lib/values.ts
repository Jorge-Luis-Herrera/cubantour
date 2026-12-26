import type { IconName } from "@/components/shared/icon";
import type { TranslationKey } from "@/i18n/types";

export interface ValueCard {
  icon: IconName;
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

export const VALUE_CARDS: ReadonlyArray<ValueCard> = [
  { icon: "leaf", titleKey: "values.1h", textKey: "values.1p" },
  { icon: "eye", titleKey: "values.2h", textKey: "values.2p" },
  { icon: "users", titleKey: "values.3h", textKey: "values.3p" },
  { icon: "sprout", titleKey: "values.4h", textKey: "values.4p" },
];
