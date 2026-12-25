"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { useLanguage } from "@/components/providers/language-provider";
import { BrandMark } from "@/components/shared/brand-mark";
import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import { NAV_ITEMS } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const hasOpenedDrawer = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      hasOpenedDrawer.current = true;
    } else if (hasOpenedDrawer.current) {
      hasOpenedDrawer.current = false;
      toggleRef.current?.focus();
    }
  }, [drawerOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[1100] border-b border-[rgba(231,224,212,0.65)] bg-[rgba(253,248,240,0.84)] backdrop-blur-[18px] backdrop-saturate-[1.6] transition-[height,background-color,box-shadow] duration-300 ease-brand",
          scrolled
            ? "h-[var(--header-h-scrolled)] bg-[rgba(253,248,240,0.95)] shadow-brand-md"
            : "h-[var(--header-h)]",
        )}
        data-print="hide"
      >
        <div className="container flex h-full items-center justify-between gap-[clamp(10px,2vw,24px)]">
          <Link
            href="/"
            aria-label={t("brand.aria")}
            className="flex flex-none items-center gap-3 text-ink-900 no-underline"
          >
            <BrandMark id="header" />
            <span>
              <span className="block font-heading text-[clamp(16px,2.2vw,19px)] leading-[1.15] font-bold tracking-[-0.01em] whitespace-nowrap">
                Cuba Yerdys Tour
              </span>
              <span className="mt-0.5 block text-[9.5px] font-semibold tracking-[0.24em] text-ink-500 uppercase max-[480px]:hidden">
                {t("brand.tag")}
              </span>
            </span>
          </Link>

          <nav className="hidden nav:block" aria-label={t("nav.aria")}>
            <ul className="flex list-none items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-block rounded-lg px-2 py-2.5 text-sm font-medium whitespace-nowrap no-underline transition-colors after:absolute after:inset-x-[13px] after:bottom-1 after:h-0.5 after:origin-left after:rounded-sm after:bg-brand-600 after:transition-transform after:duration-300 after:ease-brand after:content-['']",
                        active
                          ? "font-semibold text-brand-800 after:scale-x-100"
                          : "text-ink-700 after:scale-x-0 hover:text-brand-700 hover:after:scale-x-[0.55]",
                      )}
                    >
                      {t(item.labelKey)}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/contact"
                  className={buttonVariants({
                    variant: "brand",
                    size: "cta-sm",
                    className: "ml-2",
                  })}
                >
                  {t("nav.cta")}
                  <Icon name="arrow-right" />
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button
              ref={toggleRef}
              type="button"
              aria-label={t("a11y.menuOpen")}
              aria-expanded={drawerOpen}
              aria-controls="drawer"
              onClick={() => setDrawerOpen(true)}
              className="relative flex size-[46px] flex-none items-center justify-center rounded-xl border border-line bg-white text-ink-900 transition-[background-color,border-color,transform] duration-250 hover:border-brand-600 hover:text-brand-700 nav:hidden"
            >
              <span aria-hidden="true" className="relative block h-3.5 w-5">
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-full rounded-sm bg-current transition-[transform,top] duration-300 ease-brand",
                    drawerOpen ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute top-1.5 left-0 h-0.5 w-[70%] rounded-sm bg-current transition-opacity duration-200",
                    drawerOpen && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-full rounded-sm bg-current transition-[transform,top] duration-300 ease-brand",
                    drawerOpen ? "top-1.5 -rotate-45" : "top-3",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </>
  );
}
