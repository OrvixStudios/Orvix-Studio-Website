import { Code2, Cpu, Layers, Search, Smartphone, TrendingUp } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import AnimatedCounter from "@/components/AnimatedCounter";
import InternalLink from "@/components/InternalLink";
import { pages, serviceAnchors, serviceHref } from "@/lib/siteLinks";

const highlights = [
  { value: "100+", target: 100, detail: "Happy Clients" },
  { value: "150+", target: 150, detail: "Projects Delivered" },
  { value: "Peshawar", detail: "Our Headquarters" },
  { value: "Pakistan & Worldwide", detail: "Our Service Reach" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-(--surface-subtle) py-16 text-(--text-primary) sm:py-20 lg:py-24 border-b border-(--border-subtle)"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 lg:px-8">
        {/* Left Column */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
            01 / About Orvix Studio
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-(--text-primary) sm:text-4xl xl:text-[42px]">
            Complete Digital Solutions for Businesses in Peshawar and Pakistan
          </h2>

          <p className="mt-5 text-sm leading-7 text-(--text-secondary) sm:text-base">
            Orvix Studio provides end-to-end software development and digital marketing services
            for businesses in Peshawar, KPK, and across Pakistan. We build responsive{" "}
            <InternalLink href={serviceHref(serviceAnchors.web)}>websites</InternalLink>, scalable
            web applications,{" "}
            <InternalLink href={serviceHref(serviceAnchors.mobile)}>mobile apps</InternalLink>,{" "}
            <InternalLink href={serviceHref(serviceAnchors.ecommerce)}>e-commerce stores</InternalLink>
            , <InternalLink href={serviceHref(serviceAnchors.erp)}>ERP and CRM systems</InternalLink>
            , and{" "}
            <InternalLink href={serviceHref(serviceAnchors.ai)}>
              AI-powered automation
            </InternalLink>{" "}
            solutions that reduce manual work and improve business efficiency.
          </p>

          <p className="mt-4 text-sm leading-7 text-(--text-muted) sm:text-base">
            Our work begins with understanding your business, users, market, and goals. Then we{" "}
            <InternalLink href={pages.process}>plan, design, develop, test, and support</InternalLink>{" "}
            a solution that fits your needs—not a generic template. Alongside software development,
            our <InternalLink href={serviceHref(serviceAnchors.seo)}>SEO and digital marketing</InternalLink>{" "}
            and{" "}
            <InternalLink href={serviceHref(serviceAnchors.design)}>
              branding and graphic design
            </InternalLink>{" "}
            services help businesses improve visibility, attract qualified leads, and grow online.
          </p>

          <p className="mt-4 text-sm leading-7 text-(--text-muted) sm:text-base">
            As a Peshawar-based software company, we combine local understanding with modern
            technology to serve clients{" "}
            <InternalLink href={pages.work}>across Pakistan and worldwide</InternalLink>. Common
            questions are answered on our <InternalLink href={pages.faqs}>FAQ page</InternalLink>.
          </p>

          <AnimatedButton
            href="/contact-us#project-inquiry"
            surface="light"
            size="md"
            className="mt-7"
          >
            Get a Custom Project Quote
          </AnimatedButton>
        </div>

        {/* Right Column: Bespoke Architectural Digital Ecosystem Bento (Replaces overview.png AI clipart) */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Primary Full-Width Engineering Pillar */}
            <div className="sm:col-span-2 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card)">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--accent-soft) text-(--brand-accent-text) border border-(--accent-soft-border)">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--text-muted)">
                      Core Engineering
                    </p>
                    <h3 className="text-base font-bold text-(--text-primary)">
                      Custom Software &amp; Web Architecture
                    </h3>
                  </div>
                </div>
                <span className="hidden sm:inline-flex rounded-full border border-(--border-subtle) bg-(--surface-subtle) px-3 py-1 font-mono text-[11px] text-(--text-secondary)">
                  Tailored Builds
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-(--border-subtle) bg-(--surface-subtle) p-3">
                  <Code2 className="h-4 w-4 text-[#0175ED]" aria-hidden="true" />
                  <p className="mt-2 text-xs font-semibold text-(--text-primary)">Web Portals</p>
                  <p className="mt-0.5 text-[11px] text-(--text-muted)">Fast &amp; SEO-ready</p>
                </div>
                <div className="rounded-xl border border-(--border-subtle) bg-(--surface-subtle) p-3">
                  <Smartphone className="h-4 w-4 text-[#0175ED]" aria-hidden="true" />
                  <p className="mt-2 text-xs font-semibold text-(--text-primary)">Mobile Apps</p>
                  <p className="mt-0.5 text-[11px] text-(--text-muted)">iOS &amp; Android</p>
                </div>
                <div className="rounded-xl border border-(--border-subtle) bg-(--surface-subtle) p-3">
                  <Layers className="h-4 w-4 text-[#0175ED]" aria-hidden="true" />
                  <p className="mt-2 text-xs font-semibold text-(--text-primary)">ERP &amp; CRM</p>
                  <p className="mt-0.5 text-[11px] text-(--text-muted)">Ops &amp; Inventory</p>
                </div>
              </div>
            </div>

            {/* Secondary Card 1: AI & Workflow Automation */}
            <div className="rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-5 shadow-(--shadow-card)">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--accent-soft) text-(--brand-accent-text) border border-(--accent-soft-border)">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-(--text-primary)">
                AI &amp; Automation
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-(--text-muted)">
                Reduce repetitive manual work with practical AI workflows, support assistants, and
                automated data pipelines.
              </p>
            </div>

            {/* Secondary Card 2: SEO & Digital Growth */}
            <div className="rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-5 shadow-(--shadow-card)">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--accent-soft) text-(--brand-accent-text) border border-(--accent-soft-border)">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-bold text-(--text-primary)">
                SEO &amp; Growth
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-(--text-muted)">
                Technical SEO, branding, Google &amp; Meta campaigns built to capture qualified local
                and global demand.
              </p>
            </div>

            {/* Footer Status Bar */}
            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-(--border-subtle) bg-(--surface-card) px-5 py-3.5 text-xs text-(--text-secondary)">
              <span className="inline-flex items-center gap-2 font-medium">
                <Search className="h-3.5 w-3.5 text-[#0175ED]" aria-hidden="true" />
                Discovery-first delivery: Strategy → Build → QA → Ongoing Support
              </span>
              <span className="font-mono text-[11px] font-semibold text-(--brand-accent-text)">
                Zero Generic Templates
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Trust & Metrics Bar */}
      <div className="relative mx-auto mt-14 w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-(--border-subtle) bg-(--surface-card) shadow-(--shadow-card)">
          <div className="grid grid-cols-1 divide-y divide-(--border-subtle) lg:grid-cols-[280px_1fr] lg:divide-y-0 lg:divide-x">
            <div className="flex flex-col justify-center p-6 sm:p-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-(--brand-accent-text)">
                Track Record
              </p>
              <h3 className="mt-1.5 text-lg font-bold leading-snug text-(--text-primary) sm:text-xl">
                Trusted by Businesses Across Pakistan
              </h3>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-(--border-subtle) sm:grid-cols-4 sm:divide-y-0">
              {highlights.map(({ value, target, detail }) => (
                <div
                  key={value}
                  className="flex flex-col items-center justify-center px-4 py-6 text-center"
                >
                  <p className="text-xl font-bold tracking-tight text-(--text-primary) sm:text-2xl">
                    {target !== undefined ? (
                      <AnimatedCounter target={target} label={value} />
                    ) : (
                      value
                    )}
                  </p>
                  <p className="mt-1.5 text-xs text-(--text-muted) sm:text-sm">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
