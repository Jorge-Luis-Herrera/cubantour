"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef, useState } from "react";
import { Controller, type FieldErrors, useForm } from "react-hook-form";

import {
  buildContactMailto,
  type ContactFormValues,
  createContactSchema,
  DEFAULT_CONTACT_FORM_VALUES,
  ERROR_IDS,
  FIELD_IDS,
  INTEREST_OPTION_KEYS,
  INTEREST_VALUES,
  type InterestValue,
  isInterestValue,
  LEGACY_FIELD_NAMES,
  PREFILL_MESSAGE_KEYS,
  VALIDATED_FIELDS,
} from "@/components/pages/contact/contact-form-model";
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
  const [isMessagePrefilled, setIsMessagePrefilled] = useState(false);
  const [mailtoHref, setMailtoHref] = useState("");
  const successRef = useRef<HTMLOutputElement>(null);

  const schema = useMemo(() => createContactSchema(t), [t]);

  const {
    control,
    formState: { errors, isSubmitSuccessful },
    getValues,
    handleSubmit,
    setValue,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_CONTACT_FORM_VALUES,
    mode: "onTouched",
    reValidateMode: "onChange",
    shouldFocusError: false,
  });

  const interestOptions = INTEREST_VALUES.map((value, index) => ({
    value,
    label: t(INTEREST_OPTION_KEYS[index]),
  }));

  // Keep an automatically prefilled message in sync with the active language.
  useEffect(() => {
    if (!isMessagePrefilled) return;
    const prefillKey = PREFILL_MESSAGE_KEYS[getValues("interest")];
    if (!prefillKey) return;
    setValue("message", t(prefillKey), { shouldDirty: true });
  }, [isMessagePrefilled, t, getValues, setValue]);

  useEffect(() => {
    if (!isSubmitSuccessful) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    successRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  }, [isSubmitSuccessful]);

  const handleInterestChange = (
    value: InterestValue,
    fieldOnChange: (value: InterestValue) => void,
  ) => {
    fieldOnChange(value);

    const prefillKey = PREFILL_MESSAGE_KEYS[value];
    if ((!getValues("message").trim() || isMessagePrefilled) && prefillKey) {
      setValue("message", t(prefillKey), { shouldDirty: true });
      setIsMessagePrefilled(true);
    }
  };

  const onValid = (values: ContactFormValues) => {
    setMailtoHref(buildContactMailto(values, t));
  };

  const onInvalid = (formErrors: FieldErrors<ContactFormValues>) => {
    const firstInvalid = VALIDATED_FIELDS.find((field) => formErrors[field]);
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
    }
  };

  const submit = handleSubmit(onValid, onInvalid);

  return (
    <form
      id="contactForm"
      aria-label={t("contact.title")}
      noValidate
      onSubmit={submit}
      className="rounded-[28px] border border-line-soft bg-white p-[clamp(24px,3.4vw,40px)] shadow-brand-md"
    >
      <div className="grid grid-cols-1 gap-x-[18px] min-[560px]:grid-cols-2">
        <div className="mb-[18px]">
          <Label
            htmlFor={FIELD_IDS.fullName}
            className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
          >
            {t("form.naam.label")}{" "}
            <span className="text-coral-500" aria-hidden="true">
              *
            </span>
          </Label>
          <Controller
            control={control}
            name="fullName"
            render={({ field }) => (
              <Input
                ref={field.ref}
                id={FIELD_IDS.fullName}
                name={LEGACY_FIELD_NAMES.fullName}
                type="text"
                placeholder={t("form.naam.ph")}
                autoComplete="name"
                required
                value={field.value}
                onBlur={field.onBlur}
                onChange={(event) => field.onChange(event.target.value)}
                aria-invalid={errors.fullName ? true : undefined}
                aria-describedby={
                  errors.fullName ? ERROR_IDS.fullName : undefined
                }
                className={controlClasses}
              />
            )}
          />
          <FieldError
            id={ERROR_IDS.fullName}
            message={errors.fullName?.message}
          />
        </div>

        <div className="mb-[18px]">
          <Label
            htmlFor={FIELD_IDS.email}
            className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
          >
            {t("form.email.label")}{" "}
            <span className="text-coral-500" aria-hidden="true">
              *
            </span>
          </Label>
          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <Input
                ref={field.ref}
                id={FIELD_IDS.email}
                name={LEGACY_FIELD_NAMES.email}
                type="email"
                placeholder={t("form.email.ph")}
                autoComplete="email"
                required
                value={field.value}
                onBlur={field.onBlur}
                onChange={(event) => field.onChange(event.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? ERROR_IDS.email : undefined}
                className={controlClasses}
              />
            )}
          />
          <FieldError id={ERROR_IDS.email} message={errors.email?.message} />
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
          <Controller
            control={control}
            name="phone"
            render={({ field }) => (
              <Input
                ref={field.ref}
                id="f-tel"
                name={LEGACY_FIELD_NAMES.phone}
                type="tel"
                placeholder={t("form.tel.ph")}
                autoComplete="tel"
                value={field.value}
                onBlur={field.onBlur}
                onChange={(event) => field.onChange(event.target.value)}
                className={controlClasses}
              />
            )}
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
          <Controller
            control={control}
            name="partySize"
            render={({ field }) => (
              <Input
                ref={field.ref}
                id="f-gezelschap"
                name={LEGACY_FIELD_NAMES.partySize}
                type="text"
                placeholder={t("form.gez.ph")}
                value={field.value}
                onBlur={field.onBlur}
                onChange={(event) => field.onChange(event.target.value)}
                className={controlClasses}
              />
            )}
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
        <Controller
          control={control}
          name="country"
          render={({ field }) => (
            <Input
              ref={field.ref}
              id="f-land"
              name={LEGACY_FIELD_NAMES.country}
              type="text"
              placeholder={t("form.land.ph")}
              value={field.value}
              onBlur={field.onBlur}
              onChange={(event) => field.onChange(event.target.value)}
              className={controlClasses}
            />
          )}
        />
      </div>

      <div className="mb-[18px]">
        <Label
          htmlFor="f-interesse"
          className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
        >
          {t("form.int.label")}
        </Label>
        <Controller
          control={control}
          name="interest"
          render={({ field }) => (
            <Select
              name={LEGACY_FIELD_NAMES.interest}
              value={field.value}
              items={interestOptions}
              onOpenChange={(open) => {
                if (!open) field.onBlur();
              }}
              onValueChange={(value) => {
                if (isInterestValue(value)) {
                  handleInterestChange(value, field.onChange);
                }
              }}
            >
              <SelectTrigger
                id="f-interesse"
                className="h-auto w-full rounded-[14px] border-[1.5px] border-line bg-cream px-4 py-[13px] text-[15px] text-ink-900 shadow-none transition-[border-color,background-color,box-shadow] duration-250 focus-visible:border-brand-600 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-brand-600/12 data-[size=default]:h-auto data-[size=default]:rounded-[14px] [&_svg]:size-4 [&_svg]:text-brand-700"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-[14px] border border-line bg-white p-1.5 shadow-brand-lg ring-0">
                {interestOptions.map((option) => (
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
          )}
        />
      </div>

      <div>
        <Label
          htmlFor={FIELD_IDS.message}
          className="mb-2 flex items-baseline gap-1 text-sm leading-none font-semibold"
        >
          {t("form.bericht.label")}{" "}
          <span className="text-coral-500" aria-hidden="true">
            *
          </span>
        </Label>
        <Controller
          control={control}
          name="message"
          render={({ field }) => (
            <Textarea
              ref={field.ref}
              id={FIELD_IDS.message}
              name={LEGACY_FIELD_NAMES.message}
              placeholder={t("form.bericht.ph")}
              required
              value={field.value}
              onBlur={field.onBlur}
              onChange={(event) => {
                setIsMessagePrefilled(false);
                field.onChange(event.target.value);
              }}
              className={`${controlClasses} min-h-[120px] resize-y [field-sizing:fixed]`}
              aria-describedby={
                errors.message
                  ? `form-hint-bericht ${ERROR_IDS.message}`
                  : "form-hint-bericht"
              }
              aria-invalid={errors.message ? true : undefined}
            />
          )}
        />
        <p id="form-hint-bericht" className="mt-1.5 text-[12.5px] text-ink-500">
          {t("form.hint")}
        </p>
        <FieldError id={ERROR_IDS.message} message={errors.message?.message} />
      </div>

      <div className="mt-6 grid gap-2.5">
        <Button
          type="submit"
          variant="brand"
          size="cta"
          disabled={isSubmitSuccessful}
          className="w-full"
        >
          {isSubmitSuccessful ? t("form.submitDone") : t("form.submit")}
          <Icon name="arrow-right" />
        </Button>
      </div>

      <p className="mt-3.5 text-center text-[13px] leading-[1.6] text-ink-500">
        <RichText html={t("form.note")} />
      </p>

      {isSubmitSuccessful ? (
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
