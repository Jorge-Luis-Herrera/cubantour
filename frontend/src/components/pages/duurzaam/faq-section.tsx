import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TranslatedText } from "@/components/shared/translated-text";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { TranslationKey } from "@/i18n/types";

interface FaqEntry {
  questionKey: TranslationKey;
  answerKey: TranslationKey;
}

const FAQ_ENTRIES: ReadonlyArray<FaqEntry> = [
  { questionKey: "dur.faq.1q", answerKey: "dur.faq.1a" },
  { questionKey: "dur.faq.2q", answerKey: "dur.faq.2a" },
  { questionKey: "dur.faq.3q", answerKey: "dur.faq.3a" },
  { questionKey: "dur.faq.4q", answerKey: "dur.faq.4a" },
  { questionKey: "dur.faq.5q", answerKey: "dur.faq.5a" },
  { questionKey: "dur.faq.6q", answerKey: "dur.faq.6a" },
];

export function FaqSection() {
  return (
    <section className="relative z-[1] py-[clamp(40px,6vw,72px)]">
      <div className="container max-w-[900px]">
        <Reveal>
          <SectionHeading
            eyebrowKey="dur.faq.eyebrow"
            titleKey="dur.faq.title"
          />
        </Reveal>

        <Reveal>
          <Accordion className="mt-9">
            {FAQ_ENTRIES.map((entry) => (
              <AccordionItem key={entry.questionKey}>
                <AccordionTrigger>
                  <span>
                    <TranslatedText k={entry.questionKey} />
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <p>
                    <TranslatedText k={entry.answerKey} />
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
