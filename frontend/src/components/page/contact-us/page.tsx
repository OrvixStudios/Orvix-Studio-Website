import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";

const contactOptions = [
  {
    title: "Email",
    detail: "orviixstudio.bussiness@gmail.com",
    href: "mailto:orviixstudio.bussiness@gmail.com",
    icon: Mail,
  },
  {
    title: "Phone",
    detail: "+92 320 8334558",
    href: "tel:+923208334558",
    icon: Phone,
  },
  {
    title: "Location",
    detail: "Peshawar, Pakistan",
    href: "https://maps.google.com/?q=Peshawar,Pakistan",
    icon: MapPin,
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

        <div className="relative mx-auto grid min-h-92.5 max-w-7xl grid-cols-1 items-center gap-8 px-6 py-12 sm:px-8 lg:min-h-110 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:px-10 lg:py-14">
          <div className="relative z-10 max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Let’s Connect
            </div>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3rem]">
              Let’s Talk About Your{" "}
              <span className="block bg-linear-to-r from-[#3898FF] to-[#0175ED] bg-clip-text text-transparent">
                Next Project
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-(--text-secondary) sm:text-base sm:leading-7">
              Have an idea, a business challenge, or a project in mind? Tell us what you’re looking
              to build. Our team is ready to help.
            </p>
            <nav aria-label="Breadcrumb" className="mt-5">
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

          <div className="relative h-64 overflow-hidden rounded-3xl border border-white/12 bg-(--surface-card) shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:h-80 lg:h-88">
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

      {/* Contact Details + Dark Inquiry Form */}
      <section id="contact-details" className="scroll-mt-24 px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
          <div className="pt-1">
            <div className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              <span className="h-px w-8 bg-[#0175ED]" />
              Contact Orvix Studio
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get in <span className="text-[#3898FF]">Touch</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-(--text-secondary) sm:text-base">
              Whether you need a website, mobile app, or custom software solution, we’d love to
              hear from you.
            </p>

            <div className="mt-7 space-y-3">
              {contactOptions.map(({ title, detail, href, icon: Icon }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith("https:") ? "_blank" : undefined}
                  rel={href.startsWith("https:") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-4 shadow-(--shadow-card) transition hover:-translate-y-0.5 hover:border-[#0175ED]/55 hover:shadow-(--shadow-card-hover)"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--accent-soft-border) bg-(--accent-soft) text-(--brand-accent-text)">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-white">{title}</span>
                    <span className="mt-0.5 block truncate text-xs text-(--text-muted) sm:text-sm">
                      {detail}
                    </span>
                  </span>
                  <ArrowRight
                    className="ml-auto h-4 w-4 text-(--text-muted) transition group-hover:translate-x-1 group-hover:text-(--brand-accent-text)"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-(--border-subtle) pt-4 text-xs font-semibold text-(--text-secondary)">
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
      <section className="px-6 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--surface-card) shadow-(--shadow-card) md:grid-cols-[310px_1fr]">
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-(--accent-soft-border) bg-(--accent-soft) text-(--brand-accent-text)">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold text-white">Peshawar, Pakistan</h2>
            <p className="mt-2 text-sm leading-6 text-(--text-muted)">
              Our team is based in Peshawar and works with businesses across Pakistan and beyond.
            </p>
            <a
              href="https://maps.google.com/?q=Peshawar,Pakistan"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-bold text-(--brand-accent-text) hover:text-white transition-colors"
            >
              View location
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="relative min-h-57.5 overflow-hidden bg-(--surface-subtle) sm:min-h-70">
            <iframe
              title="Map showing Peshawar, Pakistan"
              src="https://maps.google.com/maps?q=Peshawar%2C%20Pakistan&z=12&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
