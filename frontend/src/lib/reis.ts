import type { TranslationKey } from "@/i18n/types";

export interface ReisEtappe {
  day: number;
  chip: string;
  labelKey: TranslationKey;
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

export const REIS_ETAPPES: ReadonlyArray<ReisEtappe> = [
  {
    day: 1,
    chip: "1–3",
    labelKey: "days.1l",
    titleKey: "days.1h",
    textKey: "days.1p",
  },
  {
    day: 2,
    chip: "4–6",
    labelKey: "days.2l",
    titleKey: "days.2h",
    textKey: "days.2p",
  },
  {
    day: 3,
    chip: "7–8",
    labelKey: "days.3l",
    titleKey: "days.3h",
    textKey: "days.3p",
  },
  {
    day: 4,
    chip: "9–10",
    labelKey: "days.4l",
    titleKey: "days.4h",
    textKey: "days.4p",
  },
  {
    day: 5,
    chip: "11–13",
    labelKey: "days.5l",
    titleKey: "days.5h",
    textKey: "days.5p",
  },
  {
    day: 6,
    chip: "14–16",
    labelKey: "days.6l",
    titleKey: "days.6h",
    textKey: "days.6p",
  },
  {
    day: 7,
    chip: "17–19",
    labelKey: "days.7l",
    titleKey: "days.7h",
    textKey: "days.7p",
  },
  {
    day: 8,
    chip: "20–21",
    labelKey: "days.8l",
    titleKey: "days.8h",
    textKey: "days.8p",
  },
];
