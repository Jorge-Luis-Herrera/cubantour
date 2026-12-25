"use client";

import { useEffect, useState } from "react";

import { useLanguage } from "@/components/providers/language-provider";
import { Icon } from "@/components/shared/icon";
import { CONTACT } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const { t } = useLanguage();
  const [showToTop, setShowToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowToTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <a
        href={CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("a11y.whatsapp")}
        data-print="hide"
        className="whatsapp-pulse fixed right-6 bottom-[calc(82px+env(safe-area-inset-bottom,0px))] z-[991] flex size-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#25D366_0%,#128C7E_100%)] text-white no-underline shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-[transform,box-shadow] duration-300 ease-brand before:absolute before:-inset-1 before:rounded-full before:border-2 before:border-[rgba(37,211,102,0.5)] before:animate-pulse-ring before:content-[''] hover:-translate-y-1 hover:scale-105 hover:shadow-[0_12px_32px_rgba(37,211,102,0.55)]"
      >
        <Icon name="whatsapp" filled className="size-[27px]" />
      </a>

      <button
        type="button"
        aria-label={t("a11y.toTop")}
        onClick={scrollToTop}
        data-print="hide"
        className={cn(
          "fixed right-6 bottom-[calc(24px+env(safe-area-inset-bottom,0px))] z-[990] flex size-[46px] items-center justify-center rounded-full border border-line bg-[rgba(255,255,255,0.92)] text-brand-800 shadow-brand-md backdrop-blur-[8px] transition-[opacity,visibility,transform,background-color] duration-300 ease-brand hover:bg-white",
          showToTop
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-2 opacity-0",
        )}
      >
        <Icon name="arrow-up" className="size-5" />
      </button>
    </>
  );
}
