import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock3 } from "lucide-react";
import { GlossyActionButton, GlossyContactIcon, type GlossyIconType } from "@/components/GlossyContactButton";
import InternalLink from "@/components/InternalLink";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";
import { pages, serviceAnchors, serviceHref } from "@/lib/siteLinks";

const contactOptions: {
  title: string;
  detail: string;
  href: string;
  icon: GlossyIconType;
}[] = [
  {
    title: "Email",
    detail: "orviixstudio.bussiness@gmail.com",
    href: "mailto:orviixstudio.bussiness@gmail.com",
    icon: "email",
  },
  {
    title: "Phone",
    detail: "+92 320 8334558",
    href: "tel:+923208334558",
    icon: "phone",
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

export default function ContactUsPage() {
  return (
    <div className="theme-dark overflow-hidden bg-(--surface-canvas) text-(--text-primary)">
      {/* Hero Band */}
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

        <div className="relative mx-auto grid min-h-0 max-w-7xl grid-cols-1 items-center gap-6 px-5 py-8 sm:min-h-92.5 sm:gap-8 sm:px-8 sm:py-12 lg:min-h-110 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:px-10 lg:py-14">
          <div className="relative z-10 max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-(--brand-accent-text) sm:mb-4 sm:text-xs sm:tracking-[0.22em]">
              <span className="h-px w-8 bg-[#0175ED]" />
              Let’s Connect
            </div>
            <h1 className="text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3rem]">
              Let’s Talk About Your{" "}
              <span className="block bg-linear-to-r from-[#3898FF] to-[#0175ED] bg-clip-text text-transparent">
                Next Project
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-(--text-secondary) sm:mt-5 sm:text-base sm:leading-7">
              Have an idea, a business challenge, or a project in mind? Tell us what you’re looking
              to build. You can also review our{" "}
              <InternalLink href={pages.services}>services</InternalLink>,{" "}
              <InternalLink href={pages.about}>about the studio</InternalLink>, or{" "}
              <InternalLink href={pages.faqs}>FAQs</InternalLink> before you write.
            </p>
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
                  Contact Us
                </li>
              </ol>
            </nav>
          </div>

          <div className="relative h-52 overflow-hidden rounded-2xl border border-white/12 bg-(--surface-card) shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:h-80 sm:rounded-3xl lg:h-88">
            <Image
              src="/contact-hero.png"
              alt="Orvix Studio project workspace with web, mobile, and growth tools"
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
              className="object-cover object-[76%_center]"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-[#070B12]/55 via-transparent to-[#0175ED]/10" />
          </div>
        </div>
      </section>

      {/* Light Contact Details + Dark Inquiry Form */}
      <section id="contact-details" className="scroll-mt-24 bg-white px-6 py-14 text-[#0B1426] sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
          <div className="pt-1">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#0175ED]">
              <span className="h-px w-8 bg-[#0175ED]" />
              Contact Orvix Studio
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1426] sm:text-4xl">
              Get in <span className="text-[#0175ED]">Touch</span>
            </h2>
            <p className="mt-3 max-w-md text-sm font-medium leading-6 text-slate-700 sm:text-base">
              Whether you need a{" "}
              <InternalLink href={serviceHref(serviceAnchors.web)}>website</InternalLink>,{" "}
              <InternalLink href={serviceHref(serviceAnchors.mobile)}>mobile app</InternalLink>, or{" "}
              <InternalLink href={serviceHref(serviceAnchors.software)}>
                custom software
              </InternalLink>{" "}
              solution, we’d love to hear from you.
            </p>

            <div className="theme-dark mt-7 space-y-3 rounded-3xl">
              {contactOptions.map(({ title, detail, href, icon }) => (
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

            <div className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-4 text-xs font-semibold text-slate-700">
              <Clock3 className="h-4 w-4 text-[#3898FF]" aria-hidden="true" />
              Serving businesses across Pakistan and worldwide
            </div>
          </div>

          <ProjectInquiryForm
            id="project-inquiry"
            theme="dark"
            eyebrow="We usually reply within one business day"
            heading="Send Us a Message"
            description="Tell us a little about what you need and we’ll be in touch."
            submitLabel="Send Message"
          />
        </div>
      </section>

      {/* Location Map Band */}
      <section className="bg-white px-6 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--surface-card) shadow-(--shadow-card) md:grid-cols-[310px_1fr]">
          <div className="flex flex-col items-center justify-center p-6 text-center sm:p-8">
            <GlossyContactIcon icon="location" size="md" className="mb-4" />
            <h2 className="text-lg font-bold text-white">Peshawar, Pakistan</h2>
            <p className="mt-2 text-sm leading-6 text-(--text-muted)">
              Our team is based in Peshawar and works with businesses{" "}
              <InternalLink href={pages.work}>across Pakistan and beyond</InternalLink>.
            </p>
            <a
              href="https://maps.google.com/?q=Peshawar,Pakistan"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-bold text-(--brand-accent-text) transition-colors hover:text-white"
            >
              View location
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="relative min-h-90 overflow-hidden bg-[#05080E] sm:min-h-100">
            <div
              aria-label="Stylized map of Peshawar, Pakistan, at approximately 34.01444 degrees north and 71.56750 degrees east"
              role="img"
              className="absolute inset-0 overflow-hidden bg-[#0B101A]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <defs>
                  <pattern id="peshawar-street-grid" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)">
                    <rect width="44" height="44" fill="#111927" />
                    <path d="M0 3H44 M3 0V44" stroke="#03060B" strokeWidth="8" />
                    <path d="M0 22H44 M22 0V44" stroke="#1B2636" strokeWidth="1" opacity=".8" />
                  </pattern>
                  <radialGradient id="peshawar-map-shade" cx="52%" cy="44%" r="76%">
                    <stop offset="0" stopColor="#12213A" stopOpacity=".12" />
                    <stop offset="1" stopColor="#03060C" stopOpacity=".82" />
                  </radialGradient>
                  <filter id="peshawar-route-glow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <clipPath id="peshawar-map-clip">
                    <rect width="360" height="360" rx="32" />
                  </clipPath>
                </defs>
                <g clipPath="url(#peshawar-map-clip)">
                  <rect width="360" height="360" fill="url(#peshawar-street-grid)" />
                  <path d="M-28 284 64 236l70 8 60-52 57-14 140-86" fill="none" stroke="#27364B" strokeWidth="13" />
                  <path d="M-28 284 64 236l70 8 60-52 57-14 140-86" fill="none" stroke="#080D15" strokeWidth="8" />
                  <path d="M40 378 90 286l61-44 18-74-9-109M184 378l-14-81 36-76 75-48 23-84M327 365l-40-94 22-80 74-52" fill="none" stroke="#27364B" strokeWidth="9" />
                  <path d="M-18 320 73 275l67 9 65-50 48-40" fill="none" stroke="#197DE4" strokeWidth="2" opacity=".16" />
                  <path d="M22 307 84 273l55 7 64-49 50-37" pathLength={1} fill="none" stroke="#55B3FF" strokeWidth="2.5" filter="url(#peshawar-route-glow)" className="map-route-trace" />
                  <path d="M22 307 84 273l55 7 64-49 50-37" pathLength={1} fill="none" stroke="#D5EDFF" strokeWidth="4" strokeDasharray=".12 .88" strokeDashoffset="1" filter="url(#peshawar-route-glow)" className="map-route-runner" />
                  <path d="M139 280 177 252l12-38M204 231l28-22 29-6M266 214l35-9 30-21" fill="none" stroke="#9AD7FF" strokeWidth="2" strokeDasharray="5 9" filter="url(#peshawar-route-glow)" className="animate-map-dash" />
                  <rect width="360" height="360" fill="url(#peshawar-map-shade)" />
                  <circle cx="253" cy="194" r="16" fill="none" stroke="#3898FF" strokeWidth="1.5" className="animate-map-radar" />
                  <circle cx="253" cy="194" r="16" fill="none" stroke="#7CC8FF" strokeWidth="1.5" className="animate-map-radar" style={{ animationDelay: "1.2s" }} />
                  <circle cx="253" cy="194" r="22" fill="#1684F8" opacity=".2" />
                  <circle cx="253" cy="194" r="13" fill="#1684F8" opacity=".3" />
                  <circle cx="253" cy="194" r="7.5" fill="#238EFF" stroke="#D5EDFF" strokeWidth="2.5" className="map-marker-core" />
                  <path d="M0 267H360" stroke="white" strokeOpacity=".07" />
                  <rect x="0" y="267" width="360" height="93" fill="url(#peshawar-map-shade)" />
                </g>
              </svg>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_50%,transparent_16%,rgba(3,6,12,0.16)_100%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-white/5 bg-linear-to-t from-[#05080E]/95 via-[#05080E]/75 to-transparent px-7 pb-6 pt-16 sm:px-10 sm:pb-8">
                <p className="text-sm font-semibold tracking-[0.16em] text-white sm:text-base">PESHAWAR</p>
                <p className="mt-1 font-mono text-xs text-slate-300 sm:text-sm">34.0144° N, 71.5675° E</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
