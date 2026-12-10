"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const aboutFaqs = [
  {
    question: "Where is Orvix Studio based?",
    answer:
      "Orvix Studio is based in Peshawar, Pakistan, and works with clients in nearby areas and across the country.",
  },
  {
    question: "Is Orvix Studio a registered company?",
    answer:
      "Yes. Orvix Studio is registered with the Securities and Exchange Commission of Pakistan (SECP).",
  },
  {
    question: "What kind of clients do you work with?",
    answer:
      "We work with founders, startups, local businesses, professional service providers, retailers, educational organizations, healthcare practices, and growing teams that want practical digital progress.",
  },
  {
    question: "How do we begin working together?",
    answer:
      "Start by sharing your challenge or goal. We will discuss the context, recommend a sensible next step, and outline the information needed to prepare a tailored proposal.",
  },
  {
    question: "Can we work together remotely?",
    answer:
      "Yes. We support remote collaboration through online meetings, structured communication, documented project priorities, and direct support.",
  },
];

export default function AboutFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-9 flex w-full max-w-4xl flex-col gap-3 sm:mt-12">
      {aboutFaqs.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const answerId = `about-faq-answer-${index}`;

        return (
          <article
            key={question}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setOpenIndex(index);
            }}
            className={`rounded-xl border bg-(--surface-card) px-4 py-4 transition-all duration-300 sm:px-6 sm:py-4.5 ${
              isOpen
                ? "border-[#0175ED]/60 shadow-[0_10px_28px_-6px_rgba(1,117,237,0.22)]"
                : "border-(--border-subtle) hover:border-[#0175ED]/40"
            }`}
          >
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={`flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[15px] font-semibold leading-snug transition-colors sm:text-base ${
                  isOpen ? "text-[#3898FF]" : "text-white"
                }`}
              >
                <span>{question}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0175ED]/15 text-[#3898FF]">
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>
            <div
              id={answerId}
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm leading-6 text-(--text-secondary) sm:leading-7">
                  {answer}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
