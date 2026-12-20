"use client";

import { useId, useState } from "react";

type Faq = { q: string; a: string };

/**
 * FAQ accordion. Answers stay in the HTML (for search engines) and slide
 * open and closed by animating the grid row from 0fr to 1fr.
 */
export default function FaqList({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-4">
      {faqs.map(({ q, a }, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div
            key={q}
            style={{ ["--i" as string]: index % 3 }}
            data-open={isOpen}
            className="faq-item reveal rounded-[24px] border-2 border-[var(--border)] bg-[var(--background)] shadow-[0_4px_0_var(--border)] transition-colors duration-300 data-[open=true]:bg-[var(--surface)]"
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="faq-trigger flex w-full cursor-pointer items-center justify-between gap-5 rounded-[22px] px-6 py-5 text-left font-[family-name:var(--font-heading)] text-xl font-semibold"
              >
                <span>{q}</span>
                <span aria-hidden="true" className="faq-icon">
                  <span className="faq-bar" />
                  <span className="faq-bar faq-bar-v" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-panel"
              inert={!isOpen}
            >
              <div className="overflow-hidden">
                <p className="faq-answer muted px-6 pb-6 text-lg leading-relaxed">
                  {a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
