import { LocalizedImage } from "@/components/shared/localized-image";
import { Reveal } from "@/components/shared/reveal";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface PhotoFigureProps {
  src: string;
  altKey: TranslationKey;
  captionKey: TranslationKey;
  tall?: boolean;
  dark?: boolean;
  sizes?: string;
  className?: string;
  delay?: number;
}

export function PhotoFigure({
  src,
  altKey,
  captionKey,
  tall = false,
  dark = false,
  sizes = "(min-width: 960px) 900px, 100vw",
  className,
  delay = 0,
}: PhotoFigureProps) {
  return (
    <Reveal delay={delay} className={className}>
      <figure className="my-[clamp(28px,4vw,44px)]">
        <div
          className={cn(
            "relative overflow-hidden rounded-[28px] shadow-brand-lg",
            tall ? "aspect-[4/3]" : "aspect-video",
            dark &&
              "border border-white/[0.14] shadow-[0_18px_50px_rgba(0,0,0,0.45)]",
          )}
        >
          <LocalizedImage
            src={src}
            altKey={altKey}
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>
        <figcaption
          className={cn(
            "mt-3 flex items-center justify-center gap-2 text-center text-[13.5px] italic",
            dark ? "text-white/60" : "text-ink-500",
          )}
        >
          <TranslatedText k={captionKey} />
        </figcaption>
      </figure>
    </Reveal>
  );
}
