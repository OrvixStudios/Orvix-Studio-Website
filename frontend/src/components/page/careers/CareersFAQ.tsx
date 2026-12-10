"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const careerFaqs = [
  {
    question: "Are internships paid?",
    answer:
      "Internship terms, including whether an opportunity is paid, its duration, and working arrangement, are shared clearly with shortlisted candidates before they accept an offer.",
  },
  {
    question: "Can students from any university apply?",
    answer:
      "Yes. Students and recent graduates from relevant programs can apply if they have interest in the chosen track and can meet the stated availability requirements.",
  },
  {
    question: "Do I need previous professional experience?",
    answer:
      "No. For internships and entry-level opportunities, we value motivation, foundational skills, and sample work. For experienced roles, relevant professional work will be considered.",
  },
  {
    question: "Can I apply even if no role is listed?",
    answer:
      "Yes. You can submit a general application for future openings. Keep your CV, portfolio, and preferred role clear.",
  },
  {
    question: "How will I know if my application is selected?",
    answer:
      "Shortlisted candidates will be contacted using the details provided in their application.",
  },
  {
    question: "Where should I send my CV?",
    answer:
      "Send your CV and portfolio details to orvixstudio.bussiness@gmail.com, or use the application form on this page.",
  },
];

export default function CareersFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-9 flex w-full max-w-4xl flex-col gap-3 sm:mt-12">
      {careerFaqs.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const answerId = `careers-faq-answer-${index}`;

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
