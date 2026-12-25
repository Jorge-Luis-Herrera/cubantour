import { ArrowLink } from "@/components/shared/arrow-link";
import { Icon } from "@/components/shared/icon";
import { LocalizedImage } from "@/components/shared/localized-image";
import { Reveal } from "@/components/shared/reveal";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";

interface ExcursionCardProps {
  imageSrc: string;
  altKey: TranslationKey;
  badgeKey: TranslationKey;
  metaKey: TranslationKey;
  titleKey: TranslationKey;
  textKey: TranslationKey;
  href: string;
  delay?: number;
}

export function ExcursionCard({
  imageSrc,
  altKey,
  badgeKey,
  metaKey,
  titleKey,
  textKey,
  href,
  delay = 0,
}: ExcursionCardProps) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-line-soft bg-white shadow-brand-sm transition-[transform,box-shadow,border-color] duration-[350ms] ease-brand hover:-translate-y-[5px] hover:border-brand-600/35 hover:shadow-brand-lg">
        <div className="relative aspect-[3/2] overflow-hidden">
          <LocalizedImage
            src={imageSrc}
            altKey={altKey}
            fill
            sizes="(min-width: 900px) 50vw, 100vw"
            className="object-cover transition-transform duration-[600ms] ease-brand group-hover:scale-105"
          />
          <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-[rgba(2,44,34,0.78)] px-3.5 py-[7px] text-[11.5px] font-semibold tracking-[0.06em] text-gold-400 uppercase backdrop-blur-[6px]">
            <Icon name="clock" className="size-3.5" />
            <span>
              <TranslatedText k={badgeKey} />
            </span>
          </span>
        </div>

        <div className="flex flex-1 flex-col p-[clamp(20px,2.6vw,28px)]">
          <div className="mb-3 flex flex-wrap gap-x-[18px] gap-y-2 text-[13px] font-semibold text-brand-700">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="pin" className="size-[15px]" />
              <span>
                <TranslatedText k={metaKey} />
              </span>
            </span>
          </div>

          <h3 className="mb-2.5 text-[1.4rem]">
            <TranslatedText k={titleKey} />
          </h3>
          <p className="mb-[18px] text-[15px] leading-[1.62] text-ink-700">
            <TranslatedText k={textKey} />
          </p>

          <ArrowLink href={href} labelKey="exc.link" className="mt-auto" />
        </div>
      </article>
    </Reveal>
  );
}
