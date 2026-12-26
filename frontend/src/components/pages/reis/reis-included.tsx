import type { ReactNode } from "react";

import { Icon } from "@/components/shared/icon";
import { LocalizedRichText } from "@/components/shared/localized-rich-text";
import { Reveal } from "@/components/shared/reveal";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";

const INCLUDED_KEYS: ReadonlyArray<TranslationKey> = [
  "reis.inc.2",
  "reis.inc.3",
  "reis.inc.4",
  "reis.inc.5",
  "reis.inc.6",
];

const EXCLUDED_KEYS: ReadonlyArray<TranslationKey> = [
  "reis.ninc.1",
  "reis.ninc.2",
  "reis.ninc.3",
  "reis.ninc.4",
];

function CheckItem({
  children,
  variant,
}: {
  children: ReactNode;
  variant: "tick" | "cross";
}) {
  return (
    <li className="flex items-start gap-3 border-b border-line-soft py-3.25 text-[15.5px] leading-[1.55] text-ink-700 last:border-b-0">
      <span
        className={
          variant === "tick"
            ? "mt-0.5 inline-flex size-6 flex-none items-center justify-center rounded-full bg-[#ecfdf5] text-brand-700"
            : "mt-0.5 inline-flex size-6 flex-none items-center justify-center rounded-full bg-cream-200 text-ink-500"
        }
      >
        <Icon name={variant === "tick" ? "check" : "x"} className="size-3" />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function ReisIncluded() {
  return (
    <section className="relative z-1 py-[clamp(40px,6vw,72px)]">
      <div className="container max-w-225">
        <div className="grid grid-cols-1 gap-5 min-[640px]:grid-cols-2">
          <Reveal className="h-full">
            <article className="h-full rounded-[20px] border border-line-soft bg-white p-[clamp(24px,3vw,34px)] shadow-brand-sm transition-[transform,box-shadow,border-color] duration-350 ease-brand hover:-translate-y-1 hover:border-brand-600/35 hover:shadow-brand-lg">
              <h3 className="mb-2.5 text-[1.5rem]">
                <TranslatedText k="reis.inc.title" />
              </h3>
              <ul className="mt-3.5 list-none">
                <CheckItem variant="tick">
                  <LocalizedRichText k="reis.inc.1" />
                </CheckItem>
                {INCLUDED_KEYS.map((key) => (
                  <CheckItem key={key} variant="tick">
                    <TranslatedText k={key} />
                  </CheckItem>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <article className="h-full rounded-[20px] border border-line-soft bg-white p-[clamp(24px,3vw,34px)] shadow-brand-sm transition-[transform,box-shadow,border-color] duration-350 ease-brand hover:-translate-y-1 hover:border-brand-600/35 hover:shadow-brand-lg">
              <h3 className="mb-2.5 text-[1.5rem]">
                <TranslatedText k="reis.ninc.title" />
              </h3>
              <ul className="mt-3.5 list-none">
                {EXCLUDED_KEYS.map((key) => (
                  <CheckItem key={key} variant="cross">
                    <TranslatedText k={key} />
                  </CheckItem>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
