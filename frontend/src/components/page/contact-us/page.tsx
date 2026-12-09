import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";

const contactOptions = [
  {
    title: "Email",
    detail: "Orvixstack@gmail.com",
    href: "mailto:Orvixstack@gmail.com",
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
    <div className="overflow-hidden bg-white text-[#102B4E]">
      <section className="relative isolate overflow-hidden bg-[#F0FAFF]">
        <div className="mx-auto grid min-h-92.5 max-w-7xl grid-cols-1 items-center px-6 py-10 sm:px-8 lg:min-h-110 lg:grid-cols-[0.92fr_1.08fr] lg:gap-4 lg:px-10 lg:py-12">
          <div className="relative z-10 max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#075BFF]">
              <span className="h-px w-8 bg-[#00B8FF]" />
              Let’s Connect
            </div>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[#102B4E] sm:text-5xl lg:text-[3rem]">
              Let’s Talk About Your{" "}
              <span className="block bg-linear-to-r from-[#00B8FF] to-[#075BFF] bg-clip-text text-transparent">
                Next Projects
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-[#475467] sm:text-base sm:leading-7">
              Have an idea, a business challenge, or a project in mind? Tell us what you’re looking
              to build. Our team is ready to help.
            </p>
            <nav aria-label="Breadcrumb" className="mt-5">
              <ol className="flex items-center gap-2 text-sm text-[#667085]">
                <li>
                  <Link href="/" className="transition hover:text-[#075BFF]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li aria-current="page" className="font-semibold text-[#315F83]">
                  Contact Us
                </li>
              </ol>
            </nav>
          </div>

          <div className="relative -mx-6 mt-8 h-57.5 overflow-hidden sm:mx-0 sm:h-77.5 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-full lg:w-[58%]">
            <Image
              src="/contact-hero.png"
              alt="Orvix Studio project workspace with web, mobile, and growth tools"
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 58vw"
              className="object-cover object-[68%_center] lg:object-contain lg:object-right"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#F0FAFF]/35 via-transparent to-transparent lg:bg-linear-to-r lg:from-[#F0FAFF] lg:via-[#F0FAFF]/30 lg:to-transparent" />
          </div>
        </div>
      </section>

      <section id="contact-details" className="scroll-mt-24 px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
          <div className="pt-1">
            <div className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#075BFF]">
              <span className="h-px w-8 bg-[#00B8FF]" />
              Contact Orvix Studio
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#102B4E] sm:text-4xl">
              Get in <span className="text-[#00A7F5]">Touch</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#475467] sm:text-base">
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
                  className="group flex items-center gap-4 rounded-2xl border border-[#E5EEF7] bg-white p-4 shadow-[0_4px_18px_rgba(16,42,78,0.04)] transition hover:-translate-y-0.5 hover:border-[#B8D7FF] hover:shadow-[0_10px_28px_rgba(16,42,78,0.09)]"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#0874E8]" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-[#102B4E]">{title}</span>
                    <span className="mt-0.5 block text-xs text-[#667085] sm:text-sm">{detail}</span>
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 text-[#98A2B3] transition group-hover:translate-x-1 group-hover:text-[#075BFF]" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-[#E5EEF7] pt-4 text-xs font-semibold text-[#315F83]">
              <Clock3 className="h-4 w-4 text-[#00A7F5]" aria-hidden="true" />
              Serving businesses across Pakistan and worldwide
            </div>
          </div>

          <ProjectInquiryForm
            id="project-inquiry"
            theme="light"
            eyebrow="We usually reply within one business day"
            heading="Send Us a Message"
            description="Tell us a little about what you need and we’ll be in touch."
            submitLabel="Send Message"
          />
        </div>
      </section>

      <section className="px-6 py-10 sm:px-8 sm:py-12 lg:px-10">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-[#E2ECF6] bg-white shadow-[0_12px_36px_rgba(16,42,78,0.08)] md:grid-cols-[310px_1fr]">
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <MapPin className="mb-4 h-6 w-6 text-[#0874E8]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#102B4E]">Peshawar, Pakistan</h2>
            <p className="mt-2 text-sm leading-6 text-[#667085]">
              Our team is based in Peshawar and works with businesses across Pakistan and beyond.
            </p>
            <a
              href="https://maps.google.com/?q=Peshawar,Pakistan"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#075BFF] hover:text-[#0647C7]"
            >
              View location
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="relative min-h-57.5 overflow-hidden bg-[#F4FAFF] sm:min-h-70">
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
