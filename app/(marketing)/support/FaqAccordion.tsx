"use client";

import { useId, useState } from "react";
import { faqItems } from "@/app/lib/content";
import type { FaqItemData } from "@/app/lib/content";
import { PlusIcon } from "@/app/components/icons";

export function FaqAccordion({
  items = faqItems,
  compact = false,
}: {
  items?: FaqItemData[];
  compact?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const accordionId = useId();

  return (
    <div className={compact ? "overflow-hidden rounded-xl border border-border-subtle bg-surface/80" : "space-y-2"}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${accordionId}-panel-${index}`;
        const buttonId = `${accordionId}-button-${index}`;

        return (
          <div
            key={item.question}
            className={`overflow-hidden border transition-colors ${
              isOpen
                ? "border-brand-500/35 bg-brand-500/[0.08]"
                : "border-white/[0.08] bg-background/25"
            }`}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className={`flex w-full items-center justify-between gap-4 text-left transition-colors duration-150 hover:bg-white/[0.045] ${
                compact ? "px-3 py-2.5 sm:px-4" : "rounded-xl px-4 py-4 sm:px-5"
              }`}
            >
              <span className={`${compact ? "text-xs" : "text-sm"} font-semibold leading-snug text-white/90`}>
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
                <p className={`${compact ? "px-3 pb-3 text-xs leading-5 sm:px-4" : "px-4 pb-4 text-sm leading-6 sm:px-5"} text-white/58`}>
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
