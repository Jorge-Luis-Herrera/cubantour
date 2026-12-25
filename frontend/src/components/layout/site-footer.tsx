import Link from "next/link";

import { BrandMark } from "@/components/shared/brand-mark";
import { CurrentYear } from "@/components/shared/current-year";
import { TranslatedText } from "@/components/shared/translated-text";
import { CONTACT, NAV_ITEMS } from "@/lib/site";

const linkClass =
  "block py-1.5 text-[14.5px] text-white/[0.78] no-underline transition-[color,padding-left] duration-200 ease-[var(--brand-ease)] hover:pl-1.5 hover:text-gold-400";

export function SiteFooter() {
  return (
    <footer className="relative z-[1] bg-[linear-gradient(180deg,var(--navy-900)_0%,#0a0f1c_100%)] pt-[clamp(56px,7vw,84px)] text-white before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,rgba(251,191,36,0.55),transparent)] before:content-['']">
      <div className="container">
        <div className="grid grid-cols-1 gap-11 pb-12 min-[900px]:grid-cols-[1.5fr_1fr_1.2fr] min-[900px]:gap-14">
          <div>
            <Link
              href="/"
              aria-labelledby="footer-brand-home"
              className="flex flex-none items-center gap-3 no-underline"
            >
              <BrandMark id="footer" className="drop-shadow-none" />
              <span>
                <span className="block font-heading text-[clamp(16px,2.2vw,19px)] leading-[1.15] font-bold tracking-[-0.01em] whitespace-nowrap text-white">
                  Cuba Yerdys Tour
                </span>
                <span className="mt-0.5 block text-[9.5px] font-semibold tracking-[0.24em] text-white/50 uppercase max-[480px]:hidden">
                  <TranslatedText k="brand.tag" />
                </span>
              </span>
              <span id="footer-brand-home" className="sr-only">
                <TranslatedText k="brand.aria" />
              </span>
            </Link>
            <p className="mt-[18px] mb-6 max-w-[40ch] text-[14.5px] leading-[1.7] text-white/[0.62]">
              <TranslatedText k="footer.desc" />
            </p>
          </div>

          <nav aria-labelledby="footer-nav-heading">
            <h4
              id="footer-nav-heading"
              className="mb-[18px] font-sans text-[11px] font-bold tracking-[0.22em] text-white/[0.48] uppercase"
            >
              <TranslatedText k="footer.nav.heading" />
            </h4>
            <div className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} className={linkClass}>
                  <TranslatedText k={item.labelKey} />
                </Link>
              ))}
            </div>
          </nav>

          <div>
            <h4 className="mb-[18px] font-sans text-[11px] font-bold tracking-[0.22em] text-white/[0.48] uppercase">
              <TranslatedText k="footer.contact.heading" />
            </h4>
            <p className="text-[14.5px] leading-[1.9] text-white/[0.68]">
              <strong className="text-white">{CONTACT.name}</strong>
              <br />
              <span>
                <TranslatedText k="footer.role" />
              </span>
              <br />
              <br />
              <a href={CONTACT.phoneHref} className={linkClass}>
                {CONTACT.phoneDisplay}
              </a>
              <a href={CONTACT.emailHref} className={linkClass}>
                {CONTACT.email}
              </a>
              <br />
              <span>
                <TranslatedText k="footer.locations" />
              </span>
              <br />
              {CONTACT.kvk}
            </p>
          </div>
        </div>

        <div className="border-t border-white/[0.09] py-6 pb-[30px] text-center text-[12.5px] leading-[1.8] text-white/[0.42]">
          © <CurrentYear /> Cuba Yerdys Tour.{" "}
          <TranslatedText k="footer.rights" />
          <br />
          <TranslatedText k="footer.tagline" />
        </div>
      </div>
    </footer>
  );
}
