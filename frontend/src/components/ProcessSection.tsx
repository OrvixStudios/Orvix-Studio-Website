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
      className="relative overflow-hidden bg-white py-16 text-[#102B4E] sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-36 top-12 h-96 w-96 rounded-full bg-[#06FBC0]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-7 sm:px-6 lg:px-8">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <div className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#07936D]">
            <span>Our Process</span>
            <span className="h-px w-14 bg-linear-to-r from-[#06B98E] to-transparent" />
          </div>
          <h2
            id="process-heading"
            className="text-3xl font-medium leading-tight tracking-tight text-[#102B4E] sm:text-4xl lg:text-5xl"
          >
            A Simple Process for
            <span className="mt-1 block bg-linear-to-r from-[#06B98E] to-[#02F962] bg-clip-text font-semibold text-transparent">
              Better Digital Results
            </span>
          </h2>
        </header>

        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {steps.map(({ number, title, description }) => (
            <li
              key={number}
              className="group relative flex min-h-80 flex-col overflow-hidden rounded-[22px] border border-[#E5EAF0] bg-white px-5 pb-6 pt-8 text-center shadow-[0_12px_36px_rgba(16,42,78,0.07)] transition duration-300 hover:-translate-y-2 hover:border-[#BCEFE0] hover:shadow-[0_22px_48px_rgba(16,42,78,0.13)] sm:px-6"
            >
              <span className="absolute inset-x-0 top-0 h-1.5 bg-[#315F83] transition-colors group-hover:bg-[#08B879]" aria-hidden="true" />
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#DDF9EE] text-2xl font-bold text-[#08B879]">
                {number}
              </span>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-[#315F83] sm:text-xl">
                {title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-6 text-[#667FA0] sm:text-base sm:leading-7">
                {description}
              </p>
            </li>
          ))}
        </ol>

        <div className="relative mx-auto mt-8 hidden h-14 max-w-6xl items-center justify-between px-[5%] lg:flex" aria-hidden="true">
          <span className="absolute left-[calc(5%+24px)] right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#315F83]" />
          <span className="absolute right-0 top-1/2 h-0 w-0 -translate-y-1/2 border-y-20 border-y-transparent border-l-28 border-l-[#315F83]" />
          {steps.map(({ number }) => (
            <span
              key={number}
              className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#08D991] bg-white text-lg font-bold text-[#315F83]"
            >
              {number}
            </span>
          ))}
        </div>

        <div className="mt-9 flex justify-center sm:mt-10">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#06FBC0] to-[#02F962] px-6 py-3 text-sm font-bold text-[#08251D] shadow-[0_8px_24px_rgba(6,185,142,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(6,185,142,0.25)] focus:outline-none focus:ring-4 focus:ring-[#06FBC0]/25"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
