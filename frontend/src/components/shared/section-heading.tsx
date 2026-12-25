import { LocalizedRichText } from "@/components/shared/localized-rich-text";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrowKey?: TranslationKey;
  titleKey?: TranslationKey;
  titleHtmlKey?: TranslationKey;
  leadKey?: TranslationKey;
  as?: "h1" | "h2" | "h3";
  dark?: boolean;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrowKey,
  titleKey,
  titleHtmlKey,
  leadKey,
  as: TitleTag = "h2",
  dark = false,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrowKey ? (
        <p
          className={cn(
            "mb-[18px] inline-flex items-center gap-2.5 text-[12.5px] font-semibold tracking-[0.22em] uppercase before:h-0.5 before:w-[26px] before:rounded-sm before:bg-current before:content-['']",
            dark ? "text-gold-400" : "text-brand-700",
          )}
        >
          <TranslatedText k={eyebrowKey} />
        </p>
      ) : null}

      {titleHtmlKey ? (
        <TitleTag
          className={cn(
            "mb-[18px] text-[clamp(1.85rem,3.4vw+0.6rem,2.85rem)]",
            dark ? "text-white" : "text-ink-900",
            titleClassName,
          )}
        >
          <LocalizedRichText k={titleHtmlKey} />
        </TitleTag>
      ) : titleKey ? (
        <TitleTag
          className={cn(
            "mb-[18px] text-[clamp(1.85rem,3.4vw+0.6rem,2.85rem)]",
            dark ? "text-white" : "text-ink-900",
            titleClassName,
          )}
        >
          <TranslatedText k={titleKey} />
        </TitleTag>
      ) : null}

      {leadKey ? (
        <p
          className={cn(
            "mb-[clamp(36px,5vw,52px)] text-[clamp(1.05rem,1.6vw+0.8rem,1.22rem)] leading-[1.7]",
            dark
              ? "max-w-[66ch] text-white/[0.82]"
              : "max-w-[62ch] text-ink-700",
          )}
        >
          <TranslatedText k={leadKey} />
        </p>
      ) : null}
    </div>
  );
}
