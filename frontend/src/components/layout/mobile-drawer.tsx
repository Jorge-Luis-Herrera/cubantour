"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { useLanguage } from "@/components/providers/language-provider";
import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { LANGUAGE_NAMES, SUPPORTED_LANGS } from "@/i18n/config";
import { CONTACT, NAV_ITEMS } from "@/lib/site";
import { cn } from "@/lib/utils";

interface MobileDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileDrawer({ open, onOpenChange }: MobileDrawerProps) {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1200) onOpenChange(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open, onOpenChange]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        id="drawer"
        side="right"
        showCloseButton={false}
        className="border-0 p-0"
        data-print="hide"
      >
        <SheetTitle className="sr-only">{t("a11y.drawerAria")}</SheetTitle>

        <SheetClose
          aria-label={t("a11y.menuClose")}
          className="absolute top-3.5 right-5 flex size-11 items-center justify-center rounded-xl border border-line bg-white text-ink-900 transition-colors hover:border-coral-500 hover:bg-coral-500 hover:text-white"
        >
          <Icon name="x" className="size-[18px]" />
        </SheetClose>

        <div className="flex min-h-full flex-col px-7 pt-[calc(var(--header-h)+8px)] pb-7">
          <nav aria-label={t("a11y.drawerAria")} className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => onOpenChange(false)}
                  className={cn(
                    "flex items-center justify-between border-b border-line-soft px-1 py-[15px] font-heading text-[22px] font-semibold no-underline transition-[color,padding-left] duration-250 ease-[var(--brand-ease)] hover:pl-3 hover:text-brand-700",
                    active ? "text-brand-800" : "text-ink-900",
                  )}
                >
                  {t(item.labelKey)}
                  {active ? (
                    <span className="text-[9px] text-brand-600">●</span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            onClick={() => onOpenChange(false)}
            className={buttonVariants({
              variant: "coral",
              size: "cta",
              className: "mt-[26px] w-full",
            })}
          >
            {t("nav.cta")}
            <Icon name="arrow-right" />
          </Link>

          <div className="mt-[26px] border-t border-line-soft pt-[22px]">
            <span className="block text-[11px] font-bold tracking-[0.22em] text-ink-500 uppercase">
              {t("lang.label")}
            </span>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {SUPPORTED_LANGS.map((code) => {
                const active = code === lang;
                return (
                  <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-label={LANGUAGE_NAMES[code]}
                    aria-pressed={active}
                    onClick={() => setLang(code)}
                    className={cn(
                      "rounded-[10px] border px-1 py-[11px] text-[13.5px] font-bold tracking-[0.06em] transition-colors",
                      active
                        ? "border-brand-800 bg-brand-800 text-white"
                        : "border-line bg-white text-ink-700 hover:border-brand-600 hover:text-brand-700",
                    )}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-0.5 border-t border-line-soft pt-[22px] text-[13.5px] leading-[2] text-ink-500">
            <span>{CONTACT.name}</span>
            <a
              className="font-semibold text-brand-800 no-underline hover:underline"
              href={CONTACT.phoneHref}
            >
              {CONTACT.phoneDisplay}
            </a>
            <a
              className="font-semibold text-brand-800 no-underline hover:underline"
              href={CONTACT.emailHref}
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
