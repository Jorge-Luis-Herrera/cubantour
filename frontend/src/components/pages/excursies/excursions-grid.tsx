import { ExcursionCard } from "@/components/shared/excursion-card";
import { TranslatedText } from "@/components/shared/translated-text";
import { EXCURSIES } from "@/lib/excursies";

export function ExcursionsGrid() {
  return (
    <section className="relative z-[1] py-[clamp(64px,9vw,112px)]">
      <div className="container">
        <h2 className="sr-only">
          <TranslatedText k="excp.hero.kicker" />
        </h2>
        <div className="grid grid-cols-1 gap-5 min-[900px]:grid-cols-2 min-[900px]:gap-6">
          {EXCURSIES.map((excursie, index) => (
            <ExcursionCard
              key={excursie.titleKey}
              {...excursie}
              href="/contact"
              delay={index % 2 === 0 ? 0 : 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
