"use client";

import { useState } from "react";

type FAQ = { q: string; a: string };

export default function FAQAccordion({ items }: { items: readonly FAQ[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((faq, index) => {
        const isOpen = open === index;
        return (
          <div
            key={faq.q}
            className="overflow-hidden rounded-2xl border border-accent/15 bg-card/80"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <h3 className="font-display text-base font-semibold text-white md:text-lg">
                {faq.q}
              </h3>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent transition ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-gray-300 md:text-base">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
