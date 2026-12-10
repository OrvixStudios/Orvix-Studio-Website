"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const serviceFaqs = [
  {
    question: "Can I choose only one service?",
    answer:
      "Yes. You can start with a focused service such as a website, mobile app, ERP module, brand identity, or growth campaign. We can also connect services later as your needs evolve.",
  },
  {
    question: "How do you price a project?",
    answer:
      "Project cost depends on the scope, features, integrations, content, timeline, and support requirements. After a discovery discussion, we provide a tailored proposal based on the work required.",
  },
  {
    question: "Do you build systems for a specific industry?",
    answer:
      "Yes. We shape features around the users, workflows, and reporting needs of your industry rather than forcing your business into a one-size-fits-all product.",
  },
  {
    question: "Can you improve an existing website or system?",
    answer:
      "Yes. We can assess an existing digital product, identify priority issues, and recommend improvements for performance, usability, design, integrations, or visibility.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We can provide maintenance, feature enhancements, technical support, content updates, campaign support, and a roadmap for future improvements.",
  },
  {
    question: "Do you work outside Peshawar?",
    answer:
      "Yes. We work with clients across Pakistan through online meetings, structured delivery, and direct communication.",
  },
];

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-9 flex w-full max-w-4xl flex-col gap-3 sm:mt-12">
      {serviceFaqs.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const answerId = `services-faq-answer-${index}`;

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
