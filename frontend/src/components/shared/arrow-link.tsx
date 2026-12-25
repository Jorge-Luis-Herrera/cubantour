import Link from "next/link";

import { Icon } from "@/components/shared/icon";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface ArrowLinkProps {
  href: string;
  labelKey: TranslationKey;
  className?: string;
}

export function ArrowLink({ href, labelKey, className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 py-1.5 text-[15px] font-semibold text-brand-700 no-underline transition-[gap,color] duration-[250ms] ease-brand hover:gap-3.5 hover:text-brand-900",
        className,
      )}
    >
      <TranslatedText k={labelKey} />
      <Icon name="arrow-right" />
    </Link>
  );
}
