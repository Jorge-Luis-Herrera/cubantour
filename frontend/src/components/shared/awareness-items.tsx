import { Reveal } from "@/components/shared/reveal";
import { TranslatedText } from "@/components/shared/translated-text";
import type { TranslationKey } from "@/i18n/types";

interface AwarenessItem {
  titleKey: TranslationKey;
  textKey: TranslationKey;
}

const AWARENESS_ITEMS: ReadonlyArray<AwarenessItem> = [
  { titleKey: "aware.1h", textKey: "aware.1p" },
  { titleKey: "aware.2h", textKey: "aware.2p" },
  { titleKey: "aware.3h", textKey: "aware.3p" },
  { titleKey: "aware.4h", textKey: "aware.4p" },
];

export function AwarenessItems() {
  return (
    <>
      {AWARENESS_ITEMS.map((item, index) => (
        <Reveal key={item.titleKey}>
          <h3
            className={
              index === 0
                ? "mb-2.5 text-[clamp(1.3rem,2vw,1.55rem)]"
                : "mt-[clamp(40px,5vw,56px)] mb-2.5 text-[clamp(1.3rem,2vw,1.55rem)]"
            }
          >
            <TranslatedText k={item.titleKey} />
          </h3>
          <p className="max-w-[68ch] text-ink-700">
            <TranslatedText k={item.textKey} />
          </p>
        </Reveal>
      ))}
    </>
  );
}
