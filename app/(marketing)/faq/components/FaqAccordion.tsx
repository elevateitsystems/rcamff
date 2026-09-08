"use client";

import { useId, useState } from "react";
import { faqItems } from "@/app/lib/content";
import type { FaqItemData } from "@/app/lib/content";
import { PlusIcon } from "@/app/components/icons";

export function FaqAccordion({ items = faqItems }: { items?: FaqItemData[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const accordionId = useId();

  return (
    <div className="space-y-2">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${accordionId}-panel-${index}`;
        const buttonId = `${accordionId}-button-${index}`;

        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-xl border transition-colors ${
              isOpen
                ? "border-brand-500/35 bg-white/[0.055]"
                : "border-white/[0.08] bg-white/[0.035]"
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors duration-150 hover:bg-white/[0.045] sm:px-5"
            >
              <span className="text-sm font-semibold leading-snug text-white/90">
                {item.question}
              </span>
              <PlusIcon
                className={`h-4 w-4 shrink-0 text-brand-400 transition-transform duration-200 ease-out ${
                  isOpen ? "rotate-45" : ""
                }`}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 text-sm leading-6 text-white/58 sm:px-5">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
