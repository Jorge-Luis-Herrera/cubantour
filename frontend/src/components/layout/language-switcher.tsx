"use client";

import { useState } from "react";

import { useLanguage } from "@/components/providers/language-provider";
import { Icon } from "@/components/shared/icon";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { isLang, LANGUAGE_NAMES, SUPPORTED_LANGS } from "@/i18n/config";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        aria-label={t("lang.switchAria")}
        aria-haspopup="menu"
        className="group inline-flex h-10 items-center gap-[7px] rounded-full border border-line bg-white px-[13px] text-[13px] font-bold tracking-[0.08em] text-ink-900 transition-colors outline-none hover:border-brand-600 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 max-[480px]:px-2.5"
      >
        <Icon
          name="globe"
          className="size-4 text-brand-700 max-[480px]:size-3.5"
        />
        <span lang={lang} className="min-w-[2ch] text-center">
          {lang.toUpperCase()}
        </span>
        <Icon
          name="chevron-down"
          className="size-[13px] text-ink-500 transition-transform duration-[250ms] ease-[var(--brand-ease)] group-data-[popup-open]:rotate-180"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="min-w-[200px] rounded-[14px] border border-line bg-white p-1.5 shadow-brand-lg ring-0"
      >
        <DropdownMenuRadioGroup
          value={lang}
          onValueChange={(value) => {
            if (isLang(value)) {
              setLang(value);
              setOpen(false);
            }
          }}
        >
          {SUPPORTED_LANGS.map((code) => {
            const active = code === lang;
            return (
              <DropdownMenuRadioItem
                key={code}
                value={code}
                className={cn(
                  "relative flex w-full cursor-default items-center gap-2.5 rounded-[9px] px-3 py-[11px] pr-3 text-left text-[14.5px] outline-hidden select-none transition-colors focus:bg-cream-100 focus:text-ink-900 data-highlighted:bg-cream-100 data-highlighted:text-ink-900 [&_[data-slot=dropdown-menu-radio-item-indicator]]:hidden",
                  active
                    ? "bg-[#ecfdf5] font-bold text-brand-800"
                    : "text-ink-700",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-[9px] shrink-0 rounded-full border-[1.6px] border-brand-600",
                    active && "bg-brand-600",
                  )}
                />
                <span lang={code}>{LANGUAGE_NAMES[code]}</span>
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
