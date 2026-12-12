import Image from "next/image";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Compass,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import {
  GlossyActionButton,
  type GlossyIconType,
} from "@/components/GlossyContactButton";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";
import AboutFAQ from "@/components/page/about-us/AboutFAQ";
import StepNumber from "@/components/StepNumber";

const ourValues = [
  {
    title: "Start with understanding",
    description:
      "We take time to understand the business, the audience, and the decision behind each project.",
  },
  {
    title: "Keep communication clear",
    description:
      "We explain recommendations in straightforward language and keep clients informed as work moves forward.",
  },
  {
    title: "Build for real use",
    description:
      "We focus on work that people can use, manage, and improve—not impressive-looking complexity for its own sake.",
  },
  {
    title: "Respect the long term",
    description:
      "We aim to create a foundation that can evolve with your priorities, team, and customers.",
  },
  {
    title: "Own the details",
    description:
      "Quality comes from care in planning, execution, testing, and follow-through.",
  },
];

const partnershipSteps = [
  {
    number: "01",
    title: "Listen",
    description: "We start with your context, goals, customers, and obstacles.",
  },
  {
    number: "02",
    title: "Clarify",
    description:
      "We identify the opportunity worth solving and make the recommended path easy to understand.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "We turn the agreed direction into focused work, with feedback at the points that matter.",
  },
  {
    number: "04",
    title: "Support",
    description: "We remain available to help you launch, learn, refine, and move forward.",
  },
];

const whyChooseUs = [
  "A Peshawar-based team with a broad Pakistan-wide perspective",
  "SECP registration and a professional commitment to clear client relationships",
  "One connected partner for technology, design, automation, and online growth needs",
  "Recommendations shaped around the situation—not a one-size-fits-all sales script",
  "Communication that helps non-technical decision-makers stay confident and involved",
  "Support that can continue after the first project is live",
];

const peshawarAreas = [
  "Hayatabad",
  "Saddar",
  "University Road",
  "Gulbahar",
  "Warsak Road",
  "Khyber Pakhtunkhwa",
  "Across Pakistan",
];

const trustSignals = [
  {
    title: "SECP-Registered Technology Team",
    detail:
      "Registered with the Securities and Exchange Commission of Pakistan (SECP) for accountable, professional project delivery.",
  },
  {
    title: "Peshawar Headquarters, Remote-Ready",
    detail:
      "Serving businesses across Hayatabad, Saddar, University Road, KP, and nationwide through structured online collaboration.",
  },
  {
    title: "Connected Product & Growth Delivery",
    detail:
      "Websites, custom software, mobile apps, UI/UX, and SEO handled under one coordinated team.",
  },
];

const aboutContactOptions: {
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

export default function AboutUsPage() {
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
              About Orvix Studio
            </div>

            <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[2.85rem]">
              A Digital Partner for Ideas That{" "}
              <span className="block bg-linear-to-r from-[#3898FF] to-[#0175ED] bg-clip-text text-transparent">
                Deserve to Go Further
              </span>
            </h1>

            <p className="mt-4 text-sm leading-6 text-(--text-secondary) sm:mt-5 sm:text-base sm:leading-7">
              Orvix Studio is an SECP-registered technology team based in Peshawar, Pakistan. We
              partner with ambitious businesses, founders, and organizations that want to make
              their digital presence clearer, their everyday work smoother, and their next move
              more confident.
            </p>
            <p className="mt-2.5 text-sm leading-6 text-(--text-muted) sm:mt-3 sm:text-base sm:leading-7">
              We believe good technology should feel useful—not complicated. That is why we listen
              before we recommend, ask the right questions before we build, and stay focused on
              what creates practical value for the people using it.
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
                  About Us
                </li>
              </ol>
            </nav>

            {/* Hero CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
              <AnimatedButton href="#trust-proof" surface="dark" size="md">
                Meet the Orvix Studio Team
              </AnimatedButton>
              <AnimatedButton
                href="#about-inquiry"
                surface="dark"
                variant="secondary"
                size="md"
              >
                Start a Conversation
              </AnimatedButton>
              <GlossyActionButton
                icon="whatsapp"
                label="Chat on WhatsApp"
                href="https://wa.me/923208334558"
                variant="inline"
              />
            </div>
          </div>

          <div className="relative h-52 overflow-hidden rounded-2xl border border-white/12 bg-(--surface-card) shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:h-80 sm:rounded-3xl lg:h-104">
            <Image
              src="/images/about/about-hero.jpg"
              alt="Orvix Studio team collaborating during a product planning workshop"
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
          WHO WE ARE + OUR STORY + OUR MISSION
          ========================================================================= */}
      <section className="about-light-section border-b border-slate-200 bg-white px-6 py-14 text-slate-900 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-12">
          {/* Who We Are */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
                <span className="h-px w-8 bg-[#0175ED]" />
                Who We Are
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                Built Around Useful Work and{" "}
                <span className="text-[#0175ED]">Honest Collaboration</span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
                Orvix Studio brings together people who care about turning business challenges into
                better digital experiences. Our work spans technology, design, automation, and
                growth support, but our approach stays simple: understand the real problem, choose
                the right path, and deliver work that is clear, dependable, and ready to grow with
                the client.
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
                We work with businesses at different stages. Some are taking their first serious
                step online. Others have established operations and need a smarter way to serve
                customers, manage information, or present their brand. In every case, we treat the
                project as a partnership—not a handover of generic deliverables.
              </p>
            </div>

            <div className="relative h-64 overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--surface-card) shadow-(--shadow-card) sm:h-80">
              <Image
                src="/images/about/about-story.jpg"
                alt="Digital strategy planning and business metrics analysis at Orvix Studio"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#070B12]/65 via-transparent to-transparent" />
            </div>
          </div>

          {/* Our Story & Our Mission */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0175ED]/30 bg-[#0175ED]/12 text-[#3898FF]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3898FF]">
                    Our Story
                  </span>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    From an Idea to a Trusted Working Relationship
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-(--text-secondary) sm:text-base">
                Orvix Studio was created with a straightforward belief: businesses should be able
                to access thoughtful digital expertise without being pushed into unnecessary
                complexity. Our team works from Peshawar with a focus on clear communication,
                practical planning, and work that respects each client’s time and investment.
              </p>
              <p className="mt-3 text-sm leading-7 text-(--text-secondary) sm:text-base">
                Today, we continue to build relationships with clients who value collaboration. We
                do not begin by trying to sell a fixed package. We begin by understanding where you
                are, what is getting in the way, and what a better outcome would look like.
              </p>
            </article>

            <article className="flex flex-col justify-between rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0175ED]/30 bg-[#0175ED]/12 text-[#3898FF]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3898FF]">
                      Our Mission
                    </span>
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      Make Digital Progress More Practical for Businesses
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-(--text-secondary) sm:text-base">
                  Our mission is to help businesses use technology and creative thinking with
                  purpose. We want our clients to feel more capable after working with us: clearer
                  about their opportunities, better equipped to act on them, and supported by a
                  team that communicates honestly from start to finish.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-[#0175ED]/25 bg-[#0175ED]/8 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3898FF]">
                  SECP-Registered · Peshawar, Pakistan
                </p>
                <p className="mt-1 text-sm text-(--text-secondary)">
                  Client-first technology partner built for long-term digital progress.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          OUR VALUES
          ========================================================================= */}
      <section className="about-light-section bg-white px-6 py-14 text-slate-900 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Our Values
              <span className="h-px w-8 bg-[#0175ED]" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Principles That Guide{" "}
              <span className="text-[#0175ED]">Every Project</span>
            </h2>
          </header>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ourValues.map((value, idx) => (
              <article
                key={value.title}
                className="rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) transition hover:border-[#0175ED]/45"
              >
                <span className="font-mono text-xs font-bold text-[#3898FF]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-(--text-secondary)">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          HOW WE PARTNER WITH CLIENTS
          ========================================================================= */}
      <section className="border-y border-(--border-subtle) bg-(--surface-subtle) px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              How We Partner with Clients
              <span className="h-px w-8 bg-[#0175ED]" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A Collaborative Experience from{" "}
              <span className="text-[#3898FF]">First Conversation to Next Step</span>
            </h2>
          </header>

          <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnershipSteps.map(({ number, title, description }) => (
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

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <AnimatedButton href="#about-inquiry" surface="dark" size="md">
              Share Your Business Challenge
            </AnimatedButton>
            <AnimatedButton
              href="#about-inquiry"
              surface="dark"
              variant="secondary"
              size="md"
            >
              Arrange an Introductory Call
            </AnimatedButton>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY BUSINESSES CHOOSE ORVIX STUDIO & LOCAL ROOTS, WIDER REACH
          ========================================================================= */}
      <section className="about-light-section bg-white px-6 py-14 text-slate-900 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Why Businesses Choose Orvix Studio */}
          <div className="rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-8">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <Award className="h-4 w-4 text-[#3898FF]" aria-hidden="true" />
              Why Choose Us
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Why Businesses Choose Orvix Studio
            </h2>
            <ul className="mt-5 space-y-3">
              {whyChooseUs.map((item) => (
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

          {/* Local Roots, Wider Reach */}
          <div className="flex flex-col justify-between rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) sm:p-8">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
                <MapPin className="h-4 w-4 text-[#3898FF]" aria-hidden="true" />
                Local Roots, Wider Reach
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Based in Peshawar. Ready to Work Wherever You Are.
              </h2>
              <p className="mt-4 text-sm leading-7 text-(--text-secondary) sm:text-base">
                Our local base gives us an understanding of the businesses and communities around
                Peshawar, including Hayatabad, Saddar, University Road, Gulbahar, Warsak Road, and
                surrounding areas. Through online collaboration, we also work with organizations
                across Khyber Pakhtunkhwa and Pakistan.
              </p>
              <p className="mt-3 text-sm leading-7 text-(--text-secondary) sm:text-base">
                Distance should not make a project feel distant. We keep collaboration simple
                through planned meetings, documented priorities, clear updates, and accessible
                communication.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {peshawarAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0175ED]/30 bg-[#0175ED]/10 px-3 py-1 text-xs font-medium text-[#3898FF]"
                  >
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <AnimatedButton href="https://wa.me/923208334558" surface="dark" size="md">
                Connect with Our Peshawar Team
              </AnimatedButton>
              <AnimatedButton
                href="#about-inquiry"
                surface="dark"
                variant="secondary"
                size="md"
              >
                Plan a Remote Introduction
              </AnimatedButton>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          TRUST & PROOF SECTION
          ========================================================================= */}
      <section
        id="trust-proof"
        className="scroll-mt-24 border-t border-(--border-subtle) bg-(--surface-subtle) px-6 py-14 sm:px-8 sm:py-16 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
                <ShieldCheck className="h-4 w-4 text-[#3898FF]" aria-hidden="true" />
                Trust &amp; Proof
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Show the People and Work{" "}
                <span className="text-[#3898FF]">Behind the Promise</span>
              </h2>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#0175ED]/30 bg-[#0175ED]/10 px-4 py-3 text-sm font-semibold text-white">
              <Users className="h-5 w-5 text-[#3898FF]" aria-hidden="true" />
              <span>SECP-Registered Software House · Peshawar</span>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
            {trustSignals.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card)"
              >
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-(--text-secondary)">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <section
        id="about-faqs"
        aria-labelledby="about-faqs-heading"
        className="about-light-section border-t border-slate-200 bg-white px-6 py-14 text-slate-900 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-(--brand-accent-text)">
              <span className="h-0.5 w-8 rounded-full bg-[#0175ED]" aria-hidden="true" />
              <span>FAQs</span>
              <span className="h-0.5 w-8 rounded-full bg-[#0175ED]" aria-hidden="true" />
            </div>
            <h2
              id="about-faqs-heading"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
            >
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
              Quick answers about our Peshawar headquarters, SECP registration, remote
              collaboration, and how we start new projects.
            </p>
          </header>

          <AboutFAQ />
        </div>
      </section>

      {/* =========================================================================
          FINAL CTA SECTION + INQUIRY FORM
          ========================================================================= */}
      <section
        id="about-inquiry"
        className="scroll-mt-24 border-t border-(--border-subtle) bg-(--surface-subtle) px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div className="pt-1">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Final CTA Section
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let’s Talk About{" "}
              <span className="text-[#3898FF]">What Comes Next</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-(--text-secondary) sm:text-base">
              If you have an idea, a challenge, or a digital goal that needs a more practical path
              forward, Orvix Studio is ready to listen.
            </p>

            <div className="mt-7 space-y-3">
              {aboutContactOptions.map(({ title, detail, href, icon }) => (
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
              <AnimatedButton href="#about-project-form" surface="dark" size="md">
                Schedule an Introductory Call
              </AnimatedButton>
              <GlossyActionButton
                icon="whatsapp"
                label="WhatsApp Orvix Studio"
                href="https://wa.me/923208334558"
                variant="inline"
              />
            </div>
          </div>

          <ProjectInquiryForm
            id="about-project-form"
            theme="dark"
            eyebrow="Start a Conversation"
            heading="Tell Us Your Goal"
            description="Share your business challenge or idea, and our team will recommend a practical next step."
            submitLabel="Tell Us Your Goal"
          />
        </div>
      </section>
    </div>
  );
}
