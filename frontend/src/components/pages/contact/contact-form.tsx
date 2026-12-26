"use client";

import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import { useLanguage } from "@/components/providers/language-provider";
import { Icon } from "@/components/shared/icon";
import { RichText } from "@/components/shared/rich-text";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { TranslationKey } from "@/i18n/types";

type ValidatedField = "naam" | "email" | "bericht";
type FieldName = ValidatedField | "telefoon" | "gezelschap" | "land";

interface FormValues {
  naam: string;
  email: string;
  telefoon: string;
  gezelschap: string;
  land: string;
  interesse: string;
  bericht: string;
}

const FIELD_IDS: Record<ValidatedField, string> = {
  naam: "f-naam",
  email: "f-email",
  bericht: "f-bericht",
};

const INTERESSE_KEYS: ReadonlyArray<TranslationKey> = [
  "form.sel.default",
  "form.sel.1",
  "form.sel.2",
  "form.sel.3",
  "form.sel.4",
];

const MSG_KEYS: Record<string, TranslationKey | undefined> = {
  "1": "msg.trip",
  "2": "msg.exc",
  "3": "msg.custom",
};

const TOPIC_KEYS: Record<string, TranslationKey> = {
  "0": "mailto.topicOther",
  "1": "mailto.topicTrip",
  "2": "mailto.topicExc",
  "3": "mailto.topicCustom",
  "4": "mailto.topicOther",
};

const controlClasses =
  "h-auto w-full rounded-[14px] border-[1.5px] border-line bg-cream px-4 py-[13px] text-[15px] text-ink-900 shadow-none transition-[border-color,background-color,box-shadow] duration-250 placeholder:text-ink-500 focus-visible:border-brand-600 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-brand-600/12 focus-visible:outline-none aria-invalid:border-coral-500 aria-invalid:bg-[#fff7f2] aria-invalid:ring-4 aria-invalid:ring-coral-500/12 md:text-[15px]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-coral-600"
    >
      <Icon name="alert" className="size-3.5" />
      <span>{message}</span>
    </p>
  );
}

export function ContactForm() {
  const { t } = useLanguage();
  const [values, setValues] = useState<FormValues>({
    naam: "",
    email: "",
    telefoon: "",
    gezelschap: "",
    land: "",
    interesse: "0",
    bericht: "",
  });
  const [errors, setErrors] = useState<Partial<Record<ValidatedField, string>>>(
    {},
  );
  const [prefilled, setPrefilled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");
  const successRef = useRef<HTMLOutputElement>(null);

  const interesseOptions = INTERESSE_KEYS.map((key, index) => ({
    value: String(index),
    label: t(key),
  }));

  const validateField = (
    field: ValidatedField,
    value: string,
  ): string | undefined => {
    if (field === "naam") {
      return value.trim().length >= 2 ? undefined : t("form.err.naam");
    }
    if (field === "email") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
        ? undefined
        : t("form.err.email");
    }
    return value.trim().length >= 10 ? undefined : t("form.err.bericht");
  };

  const updateField = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: ValidatedField) => {
    const message = validateField(field, values[field]);
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const handleChange = (field: FieldName, value: string) => {
    updateField(field, value);
    if (
      (field === "naam" || field === "email" || field === "bericht") &&
      errors[field]
    ) {
      const message = validateField(field, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (message) next[field] = message;
        else delete next[field];
        return next;
      });
    }
  };

  const handleInteresseChange = (value: string) => {
    const messageKey = MSG_KEYS[value];
    let nextBericht = values.bericht;
    let nextPrefilled = prefilled;

    if ((!values.bericht.trim() || prefilled) && messageKey) {
      nextBericht = t(messageKey);
      nextPrefilled = true;
    }

    setValues((prev) => ({ ...prev, interesse: value, bericht: nextBericht }));
    setPrefilled(nextPrefilled);
  };

  // Keep a prefilled message in sync with the active language or selected interest.
  useEffect(() => {
    if (!prefilled) return;
    const messageKey = MSG_KEYS[values.interesse];
    if (!messageKey) return;
    setValues((prev) => ({ ...prev, bericht: t(messageKey) }));
  }, [prefilled, t, values.interesse]);

  useEffect(() => {
    if (!submitted) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    successRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  }, [submitted]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Partial<Record<ValidatedField, string>> = {};
    let firstInvalid: ValidatedField | null = null;
    for (const field of ["naam", "email", "bericht"] as const) {
      const message = validateField(field, values[field]);
      if (message) {
        nextErrors[field] = message;
        if (!firstInvalid) firstInvalid = field;
      }
    }
    setErrors(nextErrors);
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      return;
    }

    const topicKey = TOPIC_KEYS[values.interesse] ?? "mailto.topicOther";
    const subject = t("mailto.subject").replace("{topic}", t(topicKey));
    const interestLabel =
      values.interesse === "0"
        ? "-"
        : t(`form.sel.${values.interesse}` as TranslationKey);

    const bodyLines = [
      `${t("mailto.name")}: ${values.naam.trim()}`,
      `${t("mailto.email")}: ${values.email.trim()}`,
      values.telefoon.trim()
        ? `${t("mailto.phone")}: ${values.telefoon.trim()}`
        : null,
      values.gezelschap.trim()
        ? `${t("mailto.party")}: ${values.gezelschap.trim()}`
        : null,
      values.land.trim()
        ? `${t("mailto.country")}: ${values.land.trim()}`
        : null,
      `${t("mailto.interest")}: ${interestLabel}`,
      "",
      t("mailto.message"),
      values.bericht.trim(),
    ].filter((line): line is string => line !== null);

    const mailto = `mailto:info@solutionsforcarbon.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    setMailtoHref(mailto);
    setSubmitted(true);
  };

  const inputProps = (field: ValidatedField, id: string) => ({
    id,
    name: field,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `err-${field}` : undefined,
    onBlur: () => handleBlur(field),
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      handleChange(field, event.target.value),
  });

  return (
    <form
      id="contactForm"
      aria-label={t("contact.title")}
      noValidate
      onSubmit={handleSubmit}
      className="rounded-[28px] border border-line-soft bg-white p-[clamp(24px,3.4vw,40px)] shadow-brand-md"
    >
      <div className="grid grid-cols-1 gap-x-[18px] min-[560px]:grid-cols-2">
        <div className="mb-[18px]">
          <Label
            htmlFor="f-naam"
            className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
          >
            {t("form.naam.label")}{" "}
            <span className="text-coral-500" aria-hidden="true">
              *
            </span>
          </Label>
          <Input
            type="text"
            placeholder={t("form.naam.ph")}
            autoComplete="name"
            required
            className={controlClasses}
            {...inputProps("naam", "f-naam")}
          />
          <FieldError id="err-naam" message={errors.naam} />
        </div>

        <div className="mb-[18px]">
          <Label
            htmlFor="f-email"
            className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
          >
            {t("form.email.label")}{" "}
            <span className="text-coral-500" aria-hidden="true">
              *
            </span>
          </Label>
          <Input
            type="email"
            placeholder={t("form.email.ph")}
            autoComplete="email"
            required
            className={controlClasses}
            {...inputProps("email", "f-email")}
          />
          <FieldError id="err-email" message={errors.email} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-[18px] min-[560px]:grid-cols-2">
        <div className="mb-[18px]">
          <Label
            htmlFor="f-tel"
            className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
          >
            {t("form.tel.label")}{" "}
            <span className="text-[12.5px] font-normal text-ink-500">
              {t("form.opt")}
            </span>
          </Label>
          <Input
            id="f-tel"
            type="tel"
            name="telefoon"
            placeholder={t("form.tel.ph")}
            autoComplete="tel"
            className={controlClasses}
            value={values.telefoon}
            onChange={(event) => handleChange("telefoon", event.target.value)}
          />
        </div>

        <div className="mb-[18px]">
          <Label
            htmlFor="f-gezelschap"
            className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
          >
            {t("form.gez.label")}{" "}
            <span className="text-[12.5px] font-normal text-ink-500">
              {t("form.opt")}
            </span>
          </Label>
          <Input
            id="f-gezelschap"
            type="text"
            name="gezelschap"
            placeholder={t("form.gez.ph")}
            className={controlClasses}
            value={values.gezelschap}
            onChange={(event) => handleChange("gezelschap", event.target.value)}
          />
        </div>
      </div>

      <div className="mb-[18px]">
        <Label
          htmlFor="f-land"
          className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
        >
          {t("form.land.label")}{" "}
          <span className="text-[12.5px] font-normal text-ink-500">
            {t("form.opt")}
          </span>
        </Label>
        <Input
          id="f-land"
          type="text"
          name="land"
          placeholder={t("form.land.ph")}
          className={controlClasses}
          value={values.land}
          onChange={(event) => handleChange("land", event.target.value)}
        />
      </div>

      <div className="mb-[18px]">
        <Label
          htmlFor="f-interesse"
          className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
        >
          {t("form.int.label")}
        </Label>
        <Select
          name="interesse"
          value={values.interesse}
          items={interesseOptions}
          onValueChange={(value) => {
            if (typeof value === "string") handleInteresseChange(value);
          }}
        >
          <SelectTrigger
            id="f-interesse"
            className="h-auto w-full rounded-[14px] border-[1.5px] border-line bg-cream px-4 py-[13px] text-[15px] text-ink-900 shadow-none transition-[border-color,background-color,box-shadow] duration-250 focus-visible:border-brand-600 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-brand-600/12 data-[size=default]:h-auto data-[size=default]:rounded-[14px] [&_svg]:size-4 [&_svg]:text-brand-700"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-[14px] border border-line bg-white p-1.5 shadow-brand-lg ring-0">
            {interesseOptions.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                className="rounded-[9px] px-3 py-2.5 text-[14.5px] text-ink-700 focus:bg-cream-100 focus:text-ink-900 data-highlighted:bg-cream-100 data-highlighted:text-ink-900"
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label
          htmlFor="f-bericht"
          className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
        >
          {t("form.bericht.label")}{" "}
          <span className="text-coral-500" aria-hidden="true">
            *
          </span>
        </Label>
        <Textarea
          placeholder={t("form.bericht.ph")}
          required
          className={`${controlClasses} min-h-[120px] resize-y [field-sizing:fixed]`}
          {...inputProps("bericht", "f-bericht")}
          aria-describedby={
            errors.bericht
              ? "form-hint-bericht err-bericht"
              : "form-hint-bericht"
          }
          onChange={(event) => {
            setPrefilled(false);
            handleChange("bericht", event.target.value);
          }}
        />
        <p id="form-hint-bericht" className="mt-1.5 text-[12.5px] text-ink-500">
          {t("form.hint")}
        </p>
        <FieldError id="err-bericht" message={errors.bericht} />
      </div>

      <div className="mt-6 grid gap-2.5">
        <Button
          type="submit"
          variant="brand"
          size="cta"
          disabled={submitted}
          className="w-full"
        >
          {submitted ? t("form.submitDone") : t("form.submit")}
          <Icon name="arrow-right" />
        </Button>
      </div>

      <p className="mt-3.5 text-center text-[13px] leading-[1.6] text-ink-500">
        <RichText html={t("form.note")} />
      </p>

      {submitted ? (
        <output
          ref={successRef}
          id="formSuccess"
          aria-live="polite"
          className="mt-4 block rounded-[14px] border border-brand-600/35 bg-[#ecfdf5] p-[18px] text-center text-[14.5px] leading-[1.6] text-brand-800"
        >
          <p>
            <RichText html={t("form.success")} />
          </p>
          <p className="mt-3">
            <a
              href={mailtoHref || "#"}
              className={buttonVariants({ variant: "coral", size: "cta" })}
            >
              {t("form.mailto")}
              <Icon name="arrow-right" />
            </a>
          </p>
        </output>
      ) : null}
    </form>
  );
}
