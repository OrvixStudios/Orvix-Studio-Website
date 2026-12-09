"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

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
      className="relative overflow-hidden bg-(--surface-canvas) py-16 text-(--text-primary) sm:py-20 lg:py-24 border-b border-(--border-subtle)"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:px-8">
        {/* Left Sticky Column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
            06 / FAQs
          </p>
          <h2
            id="faqs-heading"
            className="mt-3 text-3xl font-bold leading-tight tracking-[-0.025em] text-(--text-primary) sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-(--text-muted) sm:text-base sm:leading-7">
            Find answers to common questions about our services, process, and working with Orvix Studio.
          </p>

          <div className="mt-7 rounded-2xl border border-(--border-subtle) bg-(--surface-subtle) p-5">
            <p className="text-sm font-semibold text-(--text-primary)">
              Still have a specific question?
            </p>
            <p className="mt-1 text-xs leading-5 text-(--text-muted)">
              Share your requirements and our team will respond with clear timelines and pricing.
            </p>
            <Link
              href="/contact-us#project-inquiry"
              className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-(--brand-accent-text) hover:underline"
            >
              <span>Ask our team</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Column: Clean Click-to-Toggle Accordion (No hover-jump bug) */}
        <div className="flex flex-col gap-3">
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                key={question}
                className={`rounded-2xl border bg-(--surface-card) transition-colors duration-200 ${
                  isOpen
                    ? "border-[#0175ED]/55 shadow-(--shadow-card)"
                    : "border-(--border-subtle) hover:border-(--border-strong)"
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left text-[15px] font-semibold leading-snug text-(--text-primary) sm:px-6 sm:text-base cursor-pointer"
                  >
                    <span className={isOpen ? "text-(--brand-accent-text)" : ""}>
                      {question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-[#0175ED] text-white"
                          : "bg-(--accent-soft) text-[#0175ED]"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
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
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pt-0 text-sm leading-6 text-(--text-secondary) sm:px-6 sm:text-[15px] sm:leading-7">
                      {answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
