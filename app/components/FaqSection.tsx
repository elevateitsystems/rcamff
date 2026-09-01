import { FaqAccordion } from "./FaqAccordion";

export function FaqSection() {
  return (
    <section className="mt-20 sm:mt-24">
      <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
        Frequently Asked Questions
      </h2>

      <div className="mt-6">
        <FaqAccordion />
      </div>
    </section>
  );
}
