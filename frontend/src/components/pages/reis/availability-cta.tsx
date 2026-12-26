import Link from "next/link";

import { Icon } from "@/components/shared/icon";
import { TranslatedText } from "@/components/shared/translated-text";
import { buttonVariants } from "@/components/ui/button";

export function AvailabilityCta() {
  return (
    <section className="relative z-1 py-[clamp(40px,6vw,72px)]">
      <div className="container flex max-w-225 justify-center">
        <Link
          href="/contact"
          className={buttonVariants({ variant: "coral", size: "cta" })}
        >
          <TranslatedText k="reis.ctaBtn" />
          <Icon name="arrow-right" />
        </Link>
      </div>
    </section>
  );
}
