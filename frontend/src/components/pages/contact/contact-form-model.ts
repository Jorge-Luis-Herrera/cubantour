import { z } from "zod";

import type { TranslationKey } from "@/i18n/types";

export type Translate = (key: TranslationKey) => string;

export const VALIDATED_FIELDS = ["fullName", "email", "message"] as const;
export type ValidatedField = (typeof VALIDATED_FIELDS)[number];

export const FIELD_IDS: Record<ValidatedField, string> = {
  fullName: "f-naam",
  email: "f-email",
  message: "f-bericht",
};

export const ERROR_IDS: Record<ValidatedField, string> = {
  fullName: "err-naam",
  email: "err-email",
  message: "err-bericht",
};

/** DOM field names are kept for compatibility with the legacy form contract. */
export const LEGACY_FIELD_NAMES = {
  fullName: "naam",
  email: "email",
  phone: "telefoon",
  partySize: "gezelschap",
  country: "land",
  interest: "interesse",
  message: "bericht",
} as const;

export const INTEREST_VALUES = ["0", "1", "2", "3", "4"] as const;
export type InterestValue = (typeof INTEREST_VALUES)[number];

export const INTEREST_OPTION_KEYS: ReadonlyArray<TranslationKey> = [
  "form.sel.default",
  "form.sel.1",
  "form.sel.2",
  "form.sel.3",
  "form.sel.4",
];

export const PREFILL_MESSAGE_KEYS: Partial<
  Record<InterestValue, TranslationKey>
> = {
  "1": "msg.trip",
  "2": "msg.exc",
  "3": "msg.custom",
};

export const EMAIL_TOPIC_KEYS: Record<InterestValue, TranslationKey> = {
  "0": "mailto.topicOther",
  "1": "mailto.topicTrip",
  "2": "mailto.topicExc",
  "3": "mailto.topicCustom",
  "4": "mailto.topicOther",
};

// Keep the legacy validation rule verbatim while delegating validation to Zod.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function createContactSchema(t: Translate) {
  return z.object({
    fullName: z.string().trim().min(2, t("form.err.naam")),
    email: z.string().trim().regex(EMAIL_PATTERN, t("form.err.email")),
    phone: z.string().trim(),
    partySize: z.string().trim(),
    country: z.string().trim(),
    interest: z.enum(INTEREST_VALUES),
    message: z.string().trim().min(10, t("form.err.bericht")),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;

export const DEFAULT_CONTACT_FORM_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  phone: "",
  partySize: "",
  country: "",
  interest: "0",
  message: "",
};

export function isInterestValue(value: unknown): value is InterestValue {
  return (
    typeof value === "string" &&
    (INTEREST_VALUES as readonly string[]).includes(value)
  );
}

export function buildContactMailto(
  values: ContactFormValues,
  t: Translate,
): string {
  const topicKey = EMAIL_TOPIC_KEYS[values.interest];
  const subject = t("mailto.subject").replace("{topic}", t(topicKey));
  const interestLabel =
    values.interest === "0"
      ? "-"
      : t(`form.sel.${values.interest}` as TranslationKey);

  const bodyLines = [
    `${t("mailto.name")}: ${values.fullName}`,
    `${t("mailto.email")}: ${values.email}`,
    values.phone ? `${t("mailto.phone")}: ${values.phone}` : null,
    values.partySize ? `${t("mailto.party")}: ${values.partySize}` : null,
    values.country ? `${t("mailto.country")}: ${values.country}` : null,
    `${t("mailto.interest")}: ${interestLabel}`,
    "",
    t("mailto.message"),
    values.message,
  ].filter((line): line is string => line !== null);

  return `mailto:info@solutionsforcarbon.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}
