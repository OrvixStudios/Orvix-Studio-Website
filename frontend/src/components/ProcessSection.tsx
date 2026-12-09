import Link from "next/link";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn about your business, audience, competitors, goals, and challenges.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We recommend the right technology, features, timeline, and growth strategy.",
  },
  {
    number: "03",
    title: "Design & Develop",
    description:
      "Our designers and developers create a solution that is functional, attractive, secure, and easy to use.",
  },
  {
    number: "04",
    title: "Test & Launch",
    description:
      "We test performance, responsiveness, usability, and key features before launch.",
  },
  {
    number: "05",
    title: "Support & Improve",
    description:
      "After launch, we help with updates, maintenance, marketing, and future improvements.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-(--surface-subtle) py-16 text-(--text-primary) sm:py-20 lg:py-24 border-b border-(--border-subtle)"
    >
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
            03 / Our Process
          </p>
          <h2
            id="process-heading"
            className="mt-3 text-3xl font-bold leading-tight tracking-[-0.025em] text-(--text-primary) sm:text-4xl lg:text-5xl"
          >
            A Simple Process for Better Digital Results
          </h2>
        </header>

        {/* Connected 5-Step Pipeline */}
        <div className="relative mt-12 sm:mt-14">
          {/* Desktop Horizontal Connector Track */}
          <div
            className="pointer-events-none absolute left-[10%] right-[10%] top-6 hidden h-px bg-(--border-strong) lg:block"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {steps.map(({ number, title, description }) => (
              <li
                key={number}
                className="group relative flex flex-col rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) transition-all duration-200 hover:-translate-y-1 hover:border-[#0175ED]/55 hover:shadow-(--shadow-card-hover)"
              >
                <div className="relative z-10 flex items-center justify-between lg:flex-col lg:items-start lg:gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-(--accent-soft-border) bg-(--surface-card) font-mono text-sm font-bold text-[#0175ED] shadow-xs transition-colors group-hover:bg-[#0175ED] group-hover:text-white group-hover:border-transparent">
                    {number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--text-muted) lg:hidden">
                    Step {number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-(--text-primary)">
                  {title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-6 text-(--text-muted)">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex justify-center sm:mt-12">
          <Link
            href="/contact-us#project-inquiry"
            className="group inline-flex items-center gap-2 rounded-full bg-[#0175ED] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(1,117,237,0.24)] transition hover:brightness-110 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#0175ED]/25"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
