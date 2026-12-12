import Link from "next/link";
import AnimatedButton from "@/components/AnimatedButton";
import { pages } from "@/lib/siteLinks";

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
] as const;

const SECOND_DIGIT_PATHS: Record<string, string> = {
  "01": "M 41 13 L 49 5.5 V 38.5 M 40 38.5 H 58",
  "02": "M 37.5 13 C 37.5 8 42 5.5 48 5.5 C 54 5.5 58.5 9 58.5 14.5 C 58.5 19.8 54 23.2 47.5 28 L 37.5 38.5 H 59.5",
  "03": "M 38 10.5 C 40 7 43.8 5.5 48.5 5.5 C 54.2 5.5 58.2 8.8 58.2 13.5 C 58.2 17.8 54.8 20.8 49.5 21.5 M 44.5 21.5 H 49.5 C 55.2 22 59.2 25.4 59.2 30.5 C 59.2 35.6 54.5 38.5 48.2 38.5 C 43 38.5 39 36.6 37 33.2",
  "04": "M 53.5 38.5 V 5.5 L 36.5 28 H 59.5",
  "05": "M 57.5 5.5 H 39.5 L 38 20.5 C 40.5 18.5 44 17.5 48 17.5 C 54.5 17.5 59 21.8 59 28 C 59 34.4 54 38.5 47.2 38.5 C 42.2 38.5 38.5 36.6 36.5 33.2",
};

function CustomStepNumberIcon({ number }: { number: string }) {
  const gradId = `orvix-step-grad-${number}`;
  const digitPath = SECOND_DIGIT_PATHS[number] ?? SECOND_DIGIT_PATHS["01"];

  return (
    <svg
      viewBox="0 0 66 44"
      className="h-9 w-auto transition-transform duration-200 group-hover:translate-x-0.5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="60" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#0175ED" />
          <stop offset="100%" stopColor="#3898FF" />
        </linearGradient>
      </defs>

      {/* Architectural '0' with diagonal tech slash */}
      <path
        d="M 16 5.5 H 18 C 24 5.5 28 10 28 16.5 V 27.5 C 28 34 24 38.5 18 38.5 H 16 C 10 38.5 6 34 6 27.5 V 16.5 C 6 10 10 5.5 16 5.5 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 12.5 27.5 L 21.5 16.5"
        stroke="#60A5FA"
        strokeOpacity="0.65"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Custom Second Digit (1 - 5) */}
      <path
        d={digitPath}
        stroke={`url(#${gradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
            className="pointer-events-none absolute left-[10%] right-[10%] top-10 hidden h-px bg-[#0175ED]/25 lg:block"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {steps.map(({ number, title, description }) => (
              <li
                key={number}
                className="group relative flex flex-col rounded-2xl border border-white/12 bg-(--surface-contrast) p-6 text-(--text-on-contrast) shadow-[0_14px_34px_-10px_rgba(8,14,26,0.42)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0175ED]/65 hover:shadow-[0_20px_44px_-10px_rgba(1,117,237,0.3)]"
              >
                <div className="relative z-10 flex items-center justify-between">
                  <span className="sr-only">Step {number}: </span>
                  <CustomStepNumberIcon number={number} />
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-white">
                  {title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-6 text-slate-300">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:mt-12 sm:flex-row">
          <AnimatedButton
            href={pages.inquiry}
            surface="light"
            size="lg"
          >
            Start Your Project
          </AnimatedButton>
          <Link
            href={pages.faqs}
            className="text-sm font-semibold text-(--brand-accent-text) underline decoration-[#0175ED]/35 underline-offset-[3px] transition-colors hover:text-[#0175ED] hover:decoration-[#0175ED]"
          >
            Read FAQs before you start
          </Link>
        </div>
      </div>
    </section>
  );
}
