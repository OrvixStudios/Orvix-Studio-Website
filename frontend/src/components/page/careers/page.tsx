import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Code2,
  GraduationCap,
  HeartHandshake,
  Palette,
  Search,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import {
  GlossyActionButton,
  type GlossyIconType,
} from "@/components/GlossyContactButton";
import CareersApplicationForm from "@/components/page/careers/CareersApplicationForm";
import CareersFAQ from "@/components/page/careers/CareersFAQ";
import StepNumber from "@/components/StepNumber";

const learnBullets = [
  "How a project moves from a client requirement to a finished result",
  "How to communicate progress, ask better questions, and work as part of a team",
  "How to build, test, document, and improve your work",
  "How to create portfolio pieces that explain your contribution clearly",
  "How professional standards shape design, development, marketing, and client delivery",
];

const internshipTracks: {
  track: string;
  focus: string;
  icon: LucideIcon;
}[] = [
  {
    track: "Web Development",
    focus:
      "Front-end foundations, responsive layouts, website updates, testing, and version-control basics.",
    icon: Code2,
  },
  {
    track: "Mobile App Development",
    focus:
      "App interface concepts, feature planning, API understanding, testing, and user-flow thinking.",
    icon: Smartphone,
  },
  {
    track: "UI/UX & Graphic Design",
    focus:
      "Wireframes, interface patterns, brand assets, social creatives, and feedback-driven iteration.",
    icon: Palette,
  },
  {
    track: "Digital Marketing",
    focus:
      "Content planning, campaign support, search fundamentals, analytics basics, and reporting.",
    icon: Search,
  },
  {
    track: "Business Systems",
    focus:
      "Requirements gathering, documentation, workflow mapping, QA support, and product thinking.",
    icon: Workflow,
  },
];

const internshipChecklist = [
  "A current CV or short introduction",
  "Your preferred internship track",
  "Links to portfolio work, GitHub, Behance, LinkedIn, or class projects, if available",
  "Your current education status and availability",
  "A short note explaining what you want to learn",
];

const rolesWeHireFor = [
  "Web developers and full-stack developers",
  "Mobile application developers",
  "UI/UX and graphic designers",
  "Search, content, and performance marketing specialists",
  "Business analysts, QA testers, and project coordinators",
  "Client support and operations roles",
];

const whatWeLookFor = [
  "Strong fundamentals in your area of work",
  "Clear written and verbal communication",
  "A portfolio, work samples, or practical examples of what you can do",
  "Reliability, ownership, and respect for deadlines",
  "A willingness to collaborate and continue learning",
];

const hiringSteps = [
  {
    number: "01",
    title: "Application Review",
    description: "We review your CV, portfolio, and the role or track you selected.",
  },
  {
    number: "02",
    title: "Introductory Conversation",
    description:
      "Shortlisted candidates may be invited to discuss their interests, experience, and availability.",
  },
  {
    number: "03",
    title: "Skills Conversation or Practical Task",
    description:
      "Depending on the role, we may ask for a short work sample or a discussion of your existing work.",
  },
  {
    number: "04",
    title: "Final Decision",
    description: "We communicate the outcome and next steps to selected candidates.",
  },
];

const careerContactOptions: {
  title: string;
  detail: string;
  href: string;
  icon: GlossyIconType;
}[] = [
  {
    title: "Email",
    detail: "orvixstudio.bussiness@gmail.com",
    href: "mailto:orvixstudio.bussiness@gmail.com",
    icon: "email",
  },
  {
    title: "WhatsApp",
    detail: "+92 320 8334558",
    href: "https://wa.me/923208334558",
    icon: "whatsapp",
  },
  {
    title: "Location",
    detail: "Peshawar, Pakistan",
    href: "https://maps.google.com/?q=Peshawar,Pakistan",
    icon: "location",
  },
];

export default function CareersPage() {
  return (
    <div className="theme-dark overflow-hidden bg-(--surface-canvas) text-(--text-primary)">
      {/* =========================================================================
          HERO BAND (Contact Page Hero Structure & Breadcrumb)
          ========================================================================= */}
      <section className="relative isolate overflow-hidden border-b border-(--border-subtle) bg-(--surface-subtle)">
        <div
          aria-hidden="true"
          className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 78% 32%, rgba(1, 117, 237, 0.16) 0%, transparent 56%)",
          }}
        />

        <div className="relative mx-auto grid min-h-0 max-w-7xl grid-cols-1 items-center gap-6 px-5 py-8 sm:min-h-92.5 sm:gap-8 sm:px-8 sm:py-12 lg:min-h-110 lg:grid-cols-[0.98fr_1.02fr] lg:gap-10 lg:px-10 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-(--brand-accent-text) sm:mb-4 sm:text-xs sm:tracking-[0.22em]">
              <span className="h-px w-8 bg-[#0175ED]" />
              Careers at Orvix Studio
            </div>

            <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[2.85rem]">
              Learn, Build, and Grow{" "}
              <span className="block bg-linear-to-r from-[#3898FF] to-[#0175ED] bg-clip-text text-transparent">
                with Orvix Studio
              </span>
            </h1>

            <p className="mt-4 text-sm leading-6 text-(--text-secondary) sm:mt-5 sm:text-base sm:leading-7">
              Great careers begin with meaningful work, good guidance, and the chance to turn
              learning into real progress. At Orvix Studio, we welcome students, fresh graduates,
              and experienced professionals who are curious, responsible, and ready to contribute
              to work that helps businesses move forward.
            </p>
            <p className="mt-2.5 text-sm leading-6 text-(--text-muted) sm:mt-3 sm:text-base sm:leading-7">
              Whether you are looking for an internship to strengthen your portfolio or a job where
              you can grow with a collaborative team, we would like to hear from you.
            </p>

            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mt-4 sm:mt-5">
              <ol className="flex items-center gap-2 text-sm text-(--text-muted)">
                <li>
                  <Link href="/" className="transition hover:text-(--brand-accent-text)">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li aria-current="page" className="font-semibold text-white">
                  Careers
                </li>
              </ol>
            </nav>

            {/* Hero CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
              <AnimatedButton href="#career-application" surface="dark" size="md">
                Apply for an Internship
              </AnimatedButton>
              <AnimatedButton
                href="#jobs-at-orvix"
                surface="dark"
                variant="secondary"
                size="md"
              >
                View Job Opportunities
              </AnimatedButton>
              <Link
                href="#career-application"
                className="inline-flex items-center rounded-full border border-(--border-strong) bg-(--surface-card) px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#0175ED]/60 hover:text-[#3898FF]"
              >
                Send Your CV
              </Link>
            </div>
          </div>

          <div className="relative h-52 overflow-hidden rounded-2xl border border-white/12 bg-(--surface-card) shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:h-80 sm:rounded-3xl lg:h-104">
            <Image
              src="/images/careers/careers-hero.jpg"
              alt="Team collaborating around laptops at Orvix Studio workspace"
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
              className="object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-[#070B12]/65 via-transparent to-[#0175ED]/15" />
          </div>
        </div>
      </section>

      {/* =========================================================================
          CHOOSE YOUR PATH (INTERNSHIPS vs JOBS)
          ========================================================================= */}
      <section className="border-b border-slate-200 bg-white px-6 py-12 text-slate-900 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              Choose Your Path
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Two Ways to Join Orvix Studio
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <a
              href="#internships"
              className="group relative overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-7 shadow-(--shadow-card) transition duration-300 hover:-translate-y-1 hover:border-[#0175ED]/55 hover:shadow-(--shadow-card-hover)"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#0175ED]/30 bg-[#0175ED]/15 text-[#3898FF]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3898FF]">
                    For Students &amp; Fresh Learners
                  </span>
                  <h3 className="text-2xl font-bold text-white">Internships</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-(--text-secondary) sm:text-base">
                For students and fresh learners who want hands-on exposure, mentorship, and
                portfolio-ready work.
              </p>
            </a>

            <a
              href="#jobs-at-orvix"
              className="group relative overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-7 shadow-(--shadow-card) transition duration-300 hover:-translate-y-1 hover:border-[#0175ED]/55 hover:shadow-(--shadow-card-hover)"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#0175ED]/30 bg-[#0175ED]/15 text-[#3898FF]">
                  <Briefcase className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3898FF]">
                    For Experienced &amp; Entry Professionals
                  </span>
                  <h3 className="text-2xl font-bold text-white">Jobs</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-(--text-secondary) sm:text-base">
                For professionals who want to take ownership, work collaboratively, and keep
                developing their skills.
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          INTERNSHIPS FOR STUDENTS
          ========================================================================= */}
      <section
        id="internships"
        className="scroll-mt-24 bg-white px-6 py-14 text-slate-900 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Internships for Students
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Start with Real Learning,{" "}
              <span className="text-[#3898FF]">Not Just Observation</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
              Our internship program is designed for students and fresh graduates who want a
              practical introduction to professional digital work. Interns learn by participating in
              guided tasks, reviewing real-world examples, receiving feedback, and building work
              they can confidently include in a portfolio.
            </p>
          </div>

          {/* What You Can Learn + Internship Tracks */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div className="rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-8">
              <h3 className="text-xl font-bold text-white">What You Can Learn</h3>
              <ul className="mt-5 space-y-3">
                {learnBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-(--text-secondary)"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[#3898FF]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-(--border-subtle) pt-6">
                <h4 className="text-lg font-bold text-white">Who Can Apply?</h4>
                <p className="mt-2 text-sm leading-6 text-(--text-secondary)">
                  Students, recent graduates, and self-taught learners who can show genuine interest
                  in their chosen track are welcome to apply. A strong attitude, willingness to
                  learn, and a simple portfolio or sample work can be more valuable than a perfect CV.
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              <h3 className="text-xl font-bold text-slate-900">Internship Tracks</h3>
              <div className="grid grid-cols-1 gap-3.5">
                {internshipTracks.map(({ track, focus, icon: Icon }) => (
                  <div
                    key={track}
                    className="flex items-start gap-4 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-5 shadow-(--shadow-card) transition hover:border-[#0175ED]/45"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0175ED]/30 bg-[#0175ED]/12 text-[#3898FF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white sm:text-lg">{track}</h4>
                      <p className="mt-1 text-sm leading-6 text-(--text-secondary)">{focus}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What to Send with Your Internship Application */}
          <div className="mt-10 rounded-3xl border border-(--border-subtle) bg-(--surface-subtle) p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h3 className="text-xl font-bold text-white">
                  What to Send with Your Internship Application
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {internshipChecklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-6 text-(--text-secondary)"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#3898FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <AnimatedButton href="#career-application" surface="dark" size="md">
                  Apply for the Internship Program
                </AnimatedButton>
                <AnimatedButton
                  href="#career-application"
                  surface="dark"
                  variant="secondary"
                  size="md"
                >
                  Share Your Portfolio
                </AnimatedButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          JOBS AT ORVIX STUDIO
          ========================================================================= */}
      <section
        id="jobs-at-orvix"
        className="scroll-mt-24 border-y border-(--border-subtle) bg-(--surface-subtle) px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Jobs at Orvix Studio
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Bring Your Skills to Work That Has a{" "}
              <span className="text-[#3898FF]">Clear Purpose</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-(--text-secondary) sm:text-base">
              We are building a team of thoughtful people who care about quality, communication, and
              practical outcomes. When a suitable role is open, we look for people who can
              contribute their skills while staying open to feedback, learning, and collaboration.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Roles We May Hire For */}
            <div className="rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-8">
              <h3 className="text-xl font-bold text-white">Roles We May Hire For</h3>
              <ul className="mt-4 space-y-2.5">
                {rolesWeHireFor.map((role) => (
                  <li
                    key={role}
                    className="flex items-start gap-2.5 text-sm leading-6 text-(--text-secondary)"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[#3898FF]"
                      aria-hidden="true"
                    />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl border border-(--border-subtle) bg-(--surface-subtle) p-4 text-xs leading-6 text-(--text-muted) sm:text-sm">
                Availability of roles changes over time. If you do not see a listed opening, you can
                still send a general application for future consideration.
              </p>
            </div>

            {/* What We Look For + How to Apply */}
            <div className="flex flex-col justify-between rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-8">
              <div>
                <h3 className="text-xl font-bold text-white">What We Look For</h3>
                <ul className="mt-4 space-y-2.5">
                  {whatWeLookFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-6 text-(--text-secondary)"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#3898FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-(--border-subtle) pt-5">
                  <h4 className="text-lg font-bold text-white">How to Apply for a Job</h4>
                  <p className="mt-2 text-sm leading-6 text-(--text-secondary)">
                    Send your CV and portfolio link, along with the role you are interested in and a
                    concise note about why you would be a good fit. If there is a specific vacancy on
                    the website, include its title in the subject line.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                <AnimatedButton href="#career-application" surface="dark" size="md">
                  Submit a General Application
                </AnimatedButton>
                <AnimatedButton
                  href="#career-application"
                  surface="dark"
                  variant="secondary"
                  size="md"
                >
                  Check Current Vacancies
                </AnimatedButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          OUR HIRING PROCESS (4 STEPS) & LIFE AT ORVIX STUDIO
          ========================================================================= */}
      <section className="bg-white px-6 py-14 text-slate-900 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Our Hiring Process
              <span className="h-px w-8 bg-[#0175ED]" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Clear Steps,{" "}
              <span className="text-[#3898FF]">Respectful Communication</span>
            </h2>
          </header>

          <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map(({ number, title, description }) => (
              <li
                key={number}
                className="group relative flex flex-col overflow-hidden rounded-[22px] border border-(--border-subtle) bg-(--surface-card) px-5 pb-6 pt-8 text-center shadow-(--shadow-card) transition duration-300 hover:-translate-y-1.5 hover:border-[#0175ED]/45 hover:shadow-(--shadow-card-hover)"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-[#0175ED]/60 transition-colors group-hover:bg-[#0175ED]"
                />
                <StepNumber number={number} className="mx-auto h-10 w-auto" />
                <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-6 text-(--text-secondary)">
                  {description}
                </p>
              </li>
            ))}
          </ol>

          {/* Life at Orvix Studio */}
          <div className="mt-14 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
                <HeartHandshake className="h-4 w-4 text-[#3898FF]" aria-hidden="true" />
                Life at Orvix Studio
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                A Practical Environment Where Questions Are Welcome
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
                We aim to create a working environment where questions are welcome, feedback is
                useful, and people can take pride in improving their craft. The goal is not only to
                complete tasks; it is to learn how to think through a problem, work responsibly, and
                help clients succeed.
              </p>
            </div>

            <div className="relative h-60 overflow-hidden rounded-2xl border border-(--border-subtle) sm:h-72">
              <Image
                src="/images/services/software-team.jpg"
                alt="Developers and designers collaborating together at Orvix Studio"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#070B12]/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <section
        id="careers-faqs"
        aria-labelledby="careers-faqs-heading"
        className="border-t border-(--border-subtle) bg-(--surface-subtle) px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-(--brand-accent-text)">
              <span className="h-0.5 w-8 rounded-full bg-[#0175ED]" aria-hidden="true" />
              <span>FAQs</span>
              <span className="h-0.5 w-8 rounded-full bg-[#0175ED]" aria-hidden="true" />
            </div>
            <h2
              id="careers-faqs-heading"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-(--text-secondary) sm:text-base sm:leading-7">
              Clear answers about internships, university eligibility, general applications, and how
              we contact shortlisted candidates.
            </p>
          </header>

          <CareersFAQ />
        </div>
      </section>

      {/* =========================================================================
          FINAL CTA SECTION + CAREERS APPLICATION FORM
          ========================================================================= */}
      <section
        id="career-application"
        className="scroll-mt-24 border-t border-slate-200 bg-white px-6 py-14 text-slate-900 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div className="pt-1">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Final CTA Section
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Your Next Step Could{" "}
              <span className="text-[#3898FF]">Start Here</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-700 sm:text-base">
              Choose the path that fits where you are today: apply to learn through our internship
              program or introduce yourself for future job opportunities.
            </p>

            <div className="mt-7 space-y-3">
              {careerContactOptions.map(({ title, detail, href, icon }) => (
                <GlossyActionButton
                  key={title}
                  icon={icon}
                  label={title}
                  detail={detail}
                  href={href}
                  variant="card"
                  showArrow
                />
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <AnimatedButton href="#career-application-form" surface="dark" size="md">
                Send Your CV for Future Roles
              </AnimatedButton>
              <GlossyActionButton
                icon="whatsapp"
                label="Ask a Career Question"
                href="https://wa.me/923208334558"
                variant="inline"
              />
            </div>
          </div>

          <CareersApplicationForm />
        </div>
      </section>
    </div>
  );
}
