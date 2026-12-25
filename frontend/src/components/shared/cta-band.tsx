import Link from "next/link";

import { Icon } from "@/components/shared/icon";
import { LocalizedRichText } from "@/components/shared/localized-rich-text";
import { Reveal } from "@/components/shared/reveal";
import { TranslatedText } from "@/components/shared/translated-text";
import { buttonVariants } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(40rem_26rem_at_14%_20%,rgba(245,158,11,0.13),transparent_55%),radial-gradient(46rem_30rem_at_88%_80%,rgba(16,185,129,0.17),transparent_55%),linear-gradient(140deg,var(--navy-900)_0%,#131f36_100%)] py-[clamp(72px,10vw,120px)] text-center text-white">
      <div className="container">
        <div className="relative mx-auto max-w-[640px]">
          <Reveal>
            <h2 className="mb-4 text-[clamp(1.8rem,3.4vw,2.7rem)] [&_em]:font-medium [&_em]:text-gold-400">
              <LocalizedRichText k="cta.title" />
            </h2>
          </Reveal>
          <Reveal>
            <p className="mb-[30px] text-[1.08rem] leading-[1.7] text-white/[0.78]">
              <TranslatedText k="cta.text" />
            </p>
          </Reveal>
          <Reveal>
            <div className="flex flex-wrap justify-center gap-3.5">
              <Link
                href="/contact"
                className={buttonVariants({ variant: "brand", size: "cta" })}
              >
                <TranslatedText k="cta.contact" />
                <Icon name="arrow-right" />
              </Link>
              <Link
                href="/reis"
                className={buttonVariants({
                  variant: "brand-ghost",
                  size: "cta",
                })}
              >
                <TranslatedText k="cta.viewTrip" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
