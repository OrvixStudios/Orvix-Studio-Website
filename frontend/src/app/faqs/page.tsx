import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import InternalLink from "@/components/InternalLink";
import { pages, serviceAnchors, serviceHref } from "@/lib/siteLinks";
import FAQSection from "@/components/FAQSection";
import { faqPlainText, faqs } from "@/data/faqsData";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "FAQs | Software Development, Pricing & Support | Orvix Studio",
  description:
    "Answers to frequently asked questions about Orvix Studio's web development, custom software, mobile apps, SECP registration, pricing in Peshawar, and remote services.",
  alternates: {
    canonical: "/faqs",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/faqs#faqpage`,
      url: `${SITE_URL}/faqs`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faqPlainText(item),
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "FAQs", item: `${SITE_URL}/faqs` },
      ],
    },
  ],
};

export default function FAQsPage() {
  return (
    <div className="theme-dark bg-(--surface-canvas) text-(--text-primary)">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Page Hero Band */}
      <section className="relative overflow-hidden border-b border-(--border-subtle) bg-(--surface-subtle) py-10 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 82% 24%, rgba(1, 117, 237, 0.12) 0%, transparent 55%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs font-medium text-(--text-muted) sm:text-sm">
              <li>
                <Link href="/" className="transition hover:text-(--brand-accent-text)">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li aria-current="page" className="font-semibold text-(--text-primary)">
                FAQs
              </li>
            </ol>
          </nav>

          <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-(--brand-accent-text) sm:mt-5 sm:text-xs sm:tracking-[0.2em]">
            Support &amp; Information
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-(--text-primary) sm:text-5xl">
            Frequently Asked <span className="text-[#0175ED]">Questions</span>
          </h1>
          <p className="mt-3.5 max-w-2xl text-sm leading-6 text-(--text-secondary) sm:mt-4 sm:text-base sm:leading-7">
            Clear answers about Orvix Studio’s{" "}
            <InternalLink href={pages.services}>services</InternalLink>, SECP registration, project
            pricing in Peshawar,{" "}
            <InternalLink href={serviceHref(serviceAnchors.software)}>
              custom software engineering
            </InternalLink>
            , and ongoing{" "}
            <InternalLink href={serviceHref(serviceAnchors.seo)}>digital marketing</InternalLink>{" "}
            support. Ready to talk?{" "}
            <InternalLink href={pages.contact}>Contact the team</InternalLink>.
          </p>
        </div>
      </section>

      {/* Main Interactive FAQ Accordion */}
      <FAQSection />

      {/* Bottom Conversion Banner */}
      <section className="border-t border-(--border-subtle) bg-(--surface-subtle) py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-(--brand-accent-text)">
              Ready to Start?
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
              Have a Custom Project in Mind?
            </h2>
            <p className="mt-2 text-sm leading-6 text-(--text-secondary) sm:text-base">
              Tell us about your goals and we’ll prepare a clear roadmap, timeline, and tailored
              quotation for your business.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <AnimatedButton
              href={pages.inquiry}
              surface="dark"
              size="md"
            >
              Request a Consultation
            </AnimatedButton>
            <AnimatedButton
              href={pages.services}
              surface="dark"
              variant="secondary"
              size="md"
            >
              Explore Services
            </AnimatedButton>
          </div>
        </div>
      </section>
    </div>
  );
}
