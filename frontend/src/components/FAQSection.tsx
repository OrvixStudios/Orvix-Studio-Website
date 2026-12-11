"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { GlossyActionButton } from "@/components/GlossyContactButton";
import InternalLink from "@/components/InternalLink";
import { faqs } from "@/data/faqsData";

const CATEGORIES = ["All", "Services", "Pricing & Process", "Company & Coverage"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export default function FAQSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [openQuestion, setOpenQuestion] = useState<string | null>(faqs[0]?.question ?? null);

  const visibleFaqs = useMemo(
    () =>
      selectedCategory === "All"
        ? faqs
        : faqs.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  const handleCategoryChange = (category: CategoryFilter) => {
    setSelectedCategory(category);
    const nextList =
      category === "All" ? faqs : faqs.filter((item) => item.category === category);
    if (!nextList.some((item) => item.question === openQuestion)) {
      setOpenQuestion(nextList[0]?.question ?? null);
    }
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="relative overflow-hidden bg-(--surface-canvas) py-14 text-(--text-primary) sm:py-16 lg:py-20"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:px-8">
        {/* Left Sticky Column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
            Common Questions
          </p>
          <h2
            id="faqs-heading"
            className="mt-3 text-2xl font-bold leading-tight tracking-[-0.025em] text-(--text-primary) sm:text-3xl"
          >
            Everything You Need to Know Before Starting
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-(--text-muted) sm:text-base sm:leading-7">
            Browse answers about our development services, pricing, custom software builds, and
            working with Orvix Studio locally or remotely.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-6" role="tablist" aria-label="Filter FAQs by category">
            <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-(--text-muted)">
              Filter by Topic
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? "border-[#0175ED] bg-[#0175ED] text-white shadow-[0_4px_14px_rgba(1,117,237,0.28)]"
                        : "border-(--border-subtle) bg-(--surface-subtle) text-(--text-secondary) hover:border-[#0175ED]/45 hover:text-(--text-primary)"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Contact Card */}
          <div className="mt-7 rounded-2xl border border-(--border-subtle) bg-(--surface-subtle) p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-(--accent-soft-border) bg-(--accent-soft) text-(--brand-accent-text)">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-(--text-primary)">
                  Still have a specific question?
                </p>
                <p className="mt-1 text-xs leading-5 text-(--text-muted)">
                  Share your requirements and our team will respond with clear timelines and pricing.
                </p>
                <div className="mt-3.5 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact-us#project-inquiry"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--brand-accent-text) hover:underline"
                  >
                    <span>Ask our team</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <GlossyActionButton
                    icon="whatsapp"
                    label="Chat on WhatsApp"
                    href="https://wa.me/923208334558"
                    variant="inline"
                    size="xs"
                    external
                    className="text-xs font-medium text-(--text-muted) hover:text-(--text-primary)"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Click-to-Toggle Accordion */}
        <div className="flex flex-col gap-3">
          {visibleFaqs.map(({ question, answer, category }, index) => {
            const isOpen = openQuestion === question;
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
                    onClick={() => setOpenQuestion(isOpen ? null : question)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-left text-[15px] font-semibold leading-snug text-(--text-primary) sm:px-6 sm:text-base"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-(--text-muted)">
                        <HelpCircle className="h-3 w-3 text-[#0175ED]" aria-hidden="true" />
                        {category}
                      </span>
                      <span className={isOpen ? "text-(--brand-accent-text)" : ""}>
                        {question}
                      </span>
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
                      {answer.map((segment, segmentIndex) =>
                        typeof segment === "string" ? (
                          <span key={segmentIndex}>{segment}</span>
                        ) : (
                          <InternalLink key={segmentIndex} href={segment.href}>
                            {segment.text}
                          </InternalLink>
                        )
                      )}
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
