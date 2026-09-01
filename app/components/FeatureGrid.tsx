import { featureCards } from "../lib/content";
import { FeatureCard } from "./FeatureCard";

export function FeatureGrid() {
  return (
    <section className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {featureCards.map((card) => (
        <FeatureCard key={card.title} {...card} />
      ))}
    </section>
  );
}
