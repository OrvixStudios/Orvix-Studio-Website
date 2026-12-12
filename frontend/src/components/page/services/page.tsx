import Image from "next/image";
import Link from "next/link";
import {
  Bot,
  Building2,
  CheckCircle2,
  ChevronRight,
  Code2,
  MapPin,
  Palette,
  Search,
  ShoppingCart,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import {
  GlossyActionButton,
  type GlossyIconType,
} from "@/components/GlossyContactButton";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";
import ServicesFAQ from "@/components/page/services/ServicesFAQ";
import StepNumber from "@/components/StepNumber";

interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  icon: LucideIcon;
  image?: {
    src: string;
    alt: string;
  };
}

const servicePillars: ServiceDetail[] = [
  {
    id: "web-platforms",
    number: "01",
    title: "Custom Websites & Web Platforms",
    description:
      "A website should explain your value quickly, guide visitors to action, and support your operations behind the scenes. We create responsive websites, landing pages, e-commerce experiences, client portals, and tailored web platforms that are designed around real user journeys.",
    bullets: [
      "Corporate and service-business websites",
      "Landing pages for campaigns and lead capture",
      "Online stores and product catalogues",
      "Customer, staff, and vendor portals",
      "Performance, accessibility, and ongoing maintenance",
    ],
    ctaLabel: "Discuss Your Website Requirements",
    ctaHref: "#services-inquiry",
    icon: Code2,
  },
  {
    id: "business-automation",
    number: "02",
    title: "Business Systems & Process Automation",
    description:
      "When important work lives in spreadsheets, WhatsApp chats, and disconnected tools, teams lose time and visibility. We design digital systems that bring processes into one place and reduce repetitive manual work.",
    bullets: [
      "Customer and lead management platforms",
      "Inventory, sales, and operational dashboards",
      "Approval workflows and document tracking",
      "Reporting and role-based access",
      "Integrations between existing tools",
    ],
    ctaLabel: "Map Your Workflow",
    ctaHref: "#services-inquiry",
    icon: Workflow,
  },
  {
    id: "erp-crm-platforms",
    number: "03",
    title: "ERP, CRM & Industry-Specific Platforms",
    description:
      "A well-planned management system gives decision-makers timely information and gives teams a consistent way to work. We build configurable platforms for the functions that matter most to your organization.",
    bullets: [
      "Sales, purchasing, inventory, and finance workflows",
      "Customer relationship management",
      "School, clinic, retail, restaurant, and service-business modules",
      "Employee, attendance, and payroll features",
      "Analytics and management reporting",
    ],
    ctaLabel: "Request a System Consultation",
    ctaHref: "#services-inquiry",
    icon: Building2,
    image: {
      src: "/images/services/analytics-dashboard.jpg",
      alt: "Business analytics and ERP performance reporting dashboard on screen",
    },
  },
  {
    id: "mobile-apps",
    number: "04",
    title: "Mobile Application Development",
    description:
      "Mobile products can put your service, team, or operations in the hands of users wherever they are. We plan and build mobile applications with practical features, clear navigation, and a reliable connection to your business systems.",
    bullets: [
      "Customer-facing Android and iOS applications",
      "Booking, ordering, delivery, and loyalty flows",
      "Field-force and internal operations apps",
      "Push notifications and user accounts",
      "API integration and app maintenance",
    ],
    ctaLabel: "Validate Your App Idea",
    ctaHref: "#services-inquiry",
    icon: Smartphone,
  },
  {
    id: "ai-workflows",
    number: "05",
    title: "AI Workflows & Smart Automation",
    description:
      "AI is most valuable when it removes a specific bottleneck. We identify repeatable tasks and design practical workflows that help your team respond faster, organize information, and spend more time on high-value work.",
    bullets: [
      "AI-assisted customer support workflows",
      "Document and data processing",
      "Knowledge-base and internal-search tools",
      "Lead qualification and response flows",
      "Automation strategy and implementation",
    ],
    ctaLabel: "Find an Automation Opportunity",
    ctaHref: "#services-inquiry",
    icon: Bot,
  },
  {
    id: "ecommerce",
    number: "06",
    title: "E-Commerce & Payment Experiences",
    description:
      "Your online store needs to make discovery, trust, checkout, and fulfilment feel simple. We build commerce experiences that support your product catalogue, customer journey, and operational process.",
    bullets: [
      "Storefront design and product management",
      "Cart, checkout, and order-status journeys",
      "Local and international payment integration",
      "Inventory and fulfilment connections",
      "Conversion improvements and support",
    ],
    ctaLabel: "Launch or Improve Your Store",
    ctaHref: "#services-inquiry",
    icon: ShoppingCart,
    image: {
      src: "/images/services/mobile-commerce.jpg",
      alt: "Smartphone e-commerce and digital payment experience",
    },
  },
  {
    id: "seo-growth",
    number: "07",
    title: "SEO, Content & Growth Marketing",
    description:
      "Digital visibility works best when it is connected to a clear offer, a useful website, and a reliable way to handle leads. We help businesses strengthen their search presence, campaigns, content, and measurement without relying on vague activity reports.",
    bullets: [
      "Search strategy and technical site improvements",
      "Content planning and on-page optimization",
      "Paid campaign landing pages and creative support",
      "Social media content and brand communications",
      "Lead tracking and growth reporting",
    ],
    ctaLabel: "Review Your Growth Opportunities",
    ctaHref: "#services-inquiry",
    icon: Search,
  },
  {
    id: "uiux-branding",
    number: "08",
    title: "UI/UX, Branding & Graphic Design",
    description:
      "How your product looks and feels shapes whether people trust it and understand it. We create clear visual systems and intuitive interfaces that help your business communicate consistently across digital touchpoints.",
    bullets: [
      "User journeys, wireframes, and interface design",
      "Brand identity and logo systems",
      "Sales decks, brochures, and digital collateral",
      "Social media creatives and campaign assets",
      "Design support for websites and applications",
    ],
    ctaLabel: "Strengthen Your Brand Experience",
    ctaHref: "#services-inquiry",
    icon: Palette,
    image: {
      src: "/images/services/uiux-wireframes.jpg",
      alt: "Designer planning user experience wireframes at a desk with a laptop",
    },
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description: "We learn about your goals, users, processes, and current challenges.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We turn the right opportunity into a practical scope, priorities, and delivery plan.",
  },
  {
    number: "03",
    title: "Design",
    description: "We shape user journeys and visual direction before development begins.",
  },
  {
    number: "04",
    title: "Build",
    description:
      "We develop, test, and refine the solution with clear project communication.",
  },
  {
    number: "05",
    title: "Launch & Improve",
    description: "We support rollout, gather feedback, and plan the next improvements.",
  },
];

const supportedIndustries = [
  "Startups",
  "Local Service Businesses",
  "Retailers & E-Commerce",
  "Educational Organizations",
  "Healthcare Practices",
  "Hospitality Businesses",
  "Professional Firms",
  "Growing Enterprises",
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

const finalContactOptions: {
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

export default function ServicesPage() {
  return (
    <div className="theme-dark overflow-hidden bg-(--surface-canvas) text-(--text-primary)">
      {/* =========================================================================
          HERO BAND (Matches Contact Us Hero Structure & Styling)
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
              Custom Digital Solutions
            </div>

            <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[2.85rem]">
              Digital Services That Make Your Business{" "}
              <span className="mt-1 block bg-linear-to-r from-[#3898FF] to-[#0175ED] bg-clip-text text-transparent">
                Easier to Run and Easier to Choose
              </span>
            </h1>

            <p className="mt-4 text-sm leading-6 text-(--text-secondary) sm:mt-5 sm:text-base sm:leading-7">
              Orvix Studio brings technology, design, and growth strategy together for businesses
              that need more than a standard online presence. We create useful digital
              products—from customer-facing websites and mobile apps to internal systems, AI
              workflows, and marketing assets—that help teams work with more clarity and serve
              customers better.
            </p>
            <p className="mt-2.5 text-sm leading-6 text-(--text-muted) sm:mt-3 sm:text-base sm:leading-7">
              Based in Peshawar and serving clients across Pakistan, we begin with your business
              problem, not a pre-made package. Our team maps the opportunity, recommends a
              practical approach, and builds a solution your people can use with confidence.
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
                  Services
                </li>
              </ol>
            </nav>

            {/* Hero CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
              <AnimatedButton href="#our-services" surface="dark" size="md">
                Explore What We Can Build
              </AnimatedButton>
              <AnimatedButton
                href="#services-inquiry"
                surface="dark"
                variant="secondary"
                size="md"
              >
                Plan Your Digital Roadmap
              </AnimatedButton>
              <GlossyActionButton
                icon="whatsapp"
                label="Message Us on WhatsApp"
                href="https://wa.me/923208334558"
                variant="inline"
              />
            </div>
          </div>

          <div className="relative h-52 overflow-hidden rounded-2xl border border-white/12 bg-(--surface-card) shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:h-80 sm:rounded-3xl lg:h-104">
            <Image
              src="/images/services/services-hero.jpg"
              alt="Digital product designer working on website interfaces and software systems"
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
          SERVICE INTRODUCTION BAND
          ========================================================================= */}
      <section className="border-b border-(--border-subtle) px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Service Introduction
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              One Team for the Digital Work That{" "}
              <span className="text-[#3898FF]">Moves Your Business Forward</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-(--text-secondary) sm:text-base">
              Managing multiple agencies can create gaps between your website, software, brand,
              campaigns, and customer experience. Orvix Studio provides connected services that can
              work independently or as one coordinated project. Whether you need a focused upgrade
              or an end-to-end digital plan, we shape the scope around the outcome you need.
            </p>

            {/* Quick Service Anchor Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {servicePillars.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-(--border-subtle) bg-(--surface-card) px-3.5 py-1.5 text-xs font-medium text-(--text-secondary) transition hover:border-[#0175ED]/60 hover:text-white"
                >
                  <span className="font-mono text-[#3898FF]">{service.number}</span>
                  <span>{service.title}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="relative h-64 overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--surface-card) shadow-(--shadow-card) sm:h-80">
            <Image
              src="/images/services/software-team.jpg"
              alt="Software engineers collaborating on custom business applications"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#070B12]/70 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* =========================================================================
          OUR SERVICES (8 COMPREHENSIVE PILLARS)
          ========================================================================= */}
      <section
        id="our-services"
        aria-labelledby="our-services-heading"
        className="scroll-mt-24 px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Our Services
              <span className="h-px w-8 bg-[#0175ED]" />
            </div>
            <h2
              id="our-services-heading"
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Connected Capabilities Built for{" "}
              <span className="bg-linear-to-r from-[#3898FF] to-[#0175ED] bg-clip-text text-transparent">
                Real Business Growth
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-(--text-secondary) sm:text-base sm:leading-7">
              Choose a focused solution or combine multiple services under one accountable team.
            </p>
          </header>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
            {servicePillars.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="group relative flex scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) transition duration-300 hover:-translate-y-1 hover:border-[#0175ED]/45 hover:shadow-(--shadow-card-hover) sm:p-8"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#0175ED] via-[#3898FF] to-transparent opacity-70 transition-opacity group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#0175ED]/30 bg-[#0175ED]/12 text-[#3898FF]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-(--brand-accent-text)">
                          Service {service.number}
                        </span>
                        <h3 className="mt-0.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-(--text-secondary) sm:text-base sm:leading-7">
                    {service.description}
                  </p>

                  {service.image && (
                    <div className="relative mt-5 h-44 overflow-hidden rounded-2xl border border-(--border-subtle) sm:h-48">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-cover object-center transition duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#070B12]/60 via-transparent to-transparent" />
                    </div>
                  )}

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-(--border-subtle) pt-5">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-6 text-(--text-secondary)"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#3898FF]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <AnimatedButton href={service.ctaHref} surface="dark" size="md">
                      {service.ctaLabel}
                    </AnimatedButton>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          HOW WE WORK (5-STEP PROCESS)
          ========================================================================= */}
      <section
        id="how-we-work"
        aria-labelledby="how-we-work-heading"
        className="border-y border-(--border-subtle) bg-(--surface-subtle) px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              How We Work
              <span className="h-px w-8 bg-[#0175ED]" />
            </div>
            <h2
              id="how-we-work-heading"
              className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              A Clear Route from{" "}
              <span className="bg-linear-to-r from-[#3898FF] to-[#0175ED] bg-clip-text text-transparent">
                Idea to Launch
              </span>
            </h2>
          </header>

          <ol className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {processSteps.map(({ number, title, description }) => (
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
                <p className="mt-3 flex-1 text-sm leading-6 text-(--text-secondary)">
                  {description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <AnimatedButton href="#services-inquiry" surface="dark" size="md">
              Book a Discovery Call
            </AnimatedButton>
            <AnimatedButton
              href="#services-inquiry"
              surface="dark"
              variant="secondary"
              size="md"
            >
              Get a Tailored Scope
            </AnimatedButton>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHO WE SUPPORT
          ========================================================================= */}
      <section className="px-6 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl border border-(--border-subtle) bg-(--surface-card) p-7 shadow-(--shadow-card) sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
                <span className="h-px w-8 bg-[#0175ED]" />
                Who We Support
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Built for Businesses in Peshawar &amp; Across Pakistan
              </h2>
              <p className="mt-4 text-sm leading-7 text-(--text-secondary) sm:text-base">
                Our services are suited to startups, local service businesses, retailers,
                educational organizations, healthcare practices, hospitality businesses,
                professional firms, and growing companies that want stronger operations or a clearer
                digital customer experience. We work from Peshawar with clients in Hayatabad,
                Saddar, University Road, Gulbahar, Warsak Road, Khyber Pakhtunkhwa, and across
                Pakistan.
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

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {supportedIndustries.map((industry) => (
                <div
                  key={industry}
                  className="flex items-center gap-2.5 rounded-xl border border-(--border-subtle) bg-(--surface-subtle) px-4 py-3 text-sm font-medium text-(--text-secondary)"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3898FF]" aria-hidden="true" />
                  <span>{industry}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <section
        id="services-faqs"
        aria-labelledby="services-faqs-heading"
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
              id="services-faqs-heading"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-(--text-secondary) sm:text-base sm:leading-7">
              Straightforward answers about service scope, pricing, custom systems, and post-launch
              support.
            </p>
          </header>

          <ServicesFAQ />
        </div>
      </section>

      {/* =========================================================================
          FINAL CTA SECTION + INQUIRY FORM
          ========================================================================= */}
      <section
        id="services-inquiry"
        className="scroll-mt-24 border-t border-(--border-subtle) px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div className="pt-1">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Final CTA Section
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tell Us What You Want to{" "}
              <span className="text-[#3898FF]">Improve</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-(--text-secondary) sm:text-base">
              Share the challenge you want to solve, the service you are considering, or the idea
              you want to validate. Orvix Studio will help you identify a practical next step.
            </p>

            <div className="mt-7 space-y-3">
              {finalContactOptions.map(({ title, detail, href, icon }) => (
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
              <AnimatedButton href="/contact-us#project-inquiry" surface="dark" size="md">
                Start a Project Conversation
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
            id="services-project-form"
            theme="dark"
            eyebrow="Get a Tailored Estimate"
            heading="Start Your Project Scope"
            description="Tell us which service or digital challenge you want to discuss, and our team will respond with practical next steps."
            submitLabel="Get a Tailored Estimate"
          />
        </div>
      </section>
    </div>
  );
}
