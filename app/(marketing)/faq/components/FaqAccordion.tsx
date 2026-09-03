"use client";

import { useState } from "react";
import { faqItems } from "@/app/lib/content";
import { PlusIcon } from "@/app/components/icons";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle">
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={item.question}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center gap-4 px-5 py-5 text-left transition-colors duration-150 hover:bg-white/[0.03] sm:px-6"
            >
              <PlusIcon
                className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 ease-out ${
                  isOpen ? "rotate-45" : ""
                }`}
              />
              <span className="text-sm font-semibold text-white sm:text-base">
                {item.question}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pl-[52px] pr-5 text-sm leading-relaxed text-white/50 sm:pl-14 sm:pr-6">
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
