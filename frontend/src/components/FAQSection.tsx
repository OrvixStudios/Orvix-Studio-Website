"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What services does Orvix Studio provide?",
    answer:
      "We offer web development, custom software development, mobile app development, ERP and CRM systems, AI automation, e-commerce development, SEO, digital marketing, UI/UX design, and graphic design.",
  },
  {
    question: "Is Orvix Studio a registered software house?",
    answer: "Yes. Orvix Studio is an SECP-registered software house in Pakistan.",
  },
  {
    question: "How much does website development cost in Peshawar?",
    answer:
      "The cost depends on the number of pages, required features, design complexity, content, integrations, and whether you need a standard website, e-commerce store, or custom web application. Contact us for a tailored quotation.",
  },
  {
    question: "Do you develop custom software for businesses?",
    answer:
      "Yes. We build custom software based on your workflows and business requirements, including CRM, ERP, inventory, POS, reporting, and automation systems.",
  },
  {
    question: "Do you provide SEO and digital marketing after website launch?",
    answer:
      "Yes. We provide SEO, content strategy, social media marketing, paid advertising, design, and ongoing website support to help your business grow after launch.",
  },
  {
    question: "Do you work with clients outside Peshawar?",
    answer:
      "Yes. While we are based in Peshawar, we work with clients throughout Pakistan and internationally through online meetings and structured project communication.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="relative overflow-hidden bg-white py-16 text-[#102B4E] sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -left-40 top-12 h-96 w-96 rounded-full bg-[#06FBC0]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-7 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#07936D]">
            <span className="h-0.5 w-8 rounded-full bg-[#07936D]" aria-hidden="true" />
            <span>FAQs</span>
            <span className="h-0.5 w-8 rounded-full bg-[#07936D]" aria-hidden="true" />
          </div>
          <h2
            id="faqs-heading"
            className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#102B4E] sm:text-4xl lg:text-5xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#667085] sm:text-base sm:leading-7">
            Find answers to common questions about our services, process, and working with Orvix Studio.
          </p>
        </header>

        <div className="mx-auto mt-9 flex w-full max-w-4xl flex-col gap-3 sm:mt-12">
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                key={question}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setOpenIndex(index);
                }}
                className={`rounded-xl border bg-white px-4 py-4 transition-all duration-300 sm:px-6 sm:py-4.5 ${
                  isOpen
                    ? "border-[#07936D]/50 shadow-[0_8px_24px_-4px_rgba(7,147,109,0.12)]"
                    : "border-[#E2E8F0] hover:border-[#07936D]/40"
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className={`flex w-full items-center justify-between gap-4 text-left text-[15px] font-semibold leading-snug transition-colors sm:text-base ${
                      isOpen ? "text-[#07936D]" : "text-[#102B4E]"
                    }`}
                  >
                    <span>{question}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8FBF5] text-[#07936D]">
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
                  role="region"
                  aria-label={question}
                  hidden={!isOpen}
                  className="overflow-hidden"
                >
                  <p className="mb-0 mt-3 max-w-[95%] text-sm font-normal leading-relaxed text-[#475569] sm:text-[15px] sm:leading-7">
                    {answer}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
