import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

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
      className="relative overflow-hidden bg-white py-16 text-[#101828] sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-36 top-8 h-96 w-96 rounded-full bg-[#06FBC0]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-7 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-16 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-5 h-1 w-16 rounded-full bg-linear-to-r from-[#06B98E] to-[#02F962]" aria-hidden="true" />

          <h2 className="text-3xl font-semibold leading-[1.12] tracking-tight text-[#101828] sm:text-4xl xl:text-[44px]">
            Complete Digital Solutions for Businesses in{" "}
            <span className="bg-linear-to-r from-[#06B98E] to-[#02B86B] bg-clip-text text-transparent">
              Peshawar and Pakistan
            </span>
          </h2>

          <p className="mt-5 text-sm leading-6 text-[#344054] sm:text-base sm:leading-7">
            Orvix Studio provides end-to-end software development and digital marketing services
            for businesses in Peshawar, KPK, and across Pakistan. We build responsive websites,
            scalable web applications, mobile apps, e-commerce stores, ERP and CRM systems, and
            AI-powered automation solutions that reduce manual work and improve business efficiency.
          </p>

          <p className="mt-4 text-sm leading-6 text-[#475467] sm:text-base sm:leading-7">
            Our work begins with understanding your business, users, market, and goals. Then we
            plan, design, develop, test, and support a solution that fits your needs—not a generic
            template. Alongside software development, our SEO, branding, graphic design, and digital
            marketing services help businesses improve their visibility, attract qualified leads,
            and grow online.
          </p>

          <p className="mt-4 text-sm leading-6 text-[#475467] sm:text-base sm:leading-7">
            As a Peshawar-based software company, we combine local understanding with modern
            technology to serve clients across Pakistan and worldwide.
          </p>

          <Link
            href="/contact"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#06FBC0] to-[#02F962] px-6 py-3 text-sm font-bold text-[#08251D] shadow-[0_8px_24px_rgba(6,185,142,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(6,185,142,0.25)] focus:outline-none focus:ring-4 focus:ring-[#06FBC0]/25"
          >
            Get a Custom Project Quote
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
          <div className="pointer-events-none absolute inset-10 rounded-full bg-[#9EF5DE]/50 blur-3xl" aria-hidden="true" />
          <Image
            src="/overview.png"
            alt="Orvix digital services, including web development, SEO, mobile apps, e-commerce and AI automation"
            width={1536}
            height={1024}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="relative h-auto w-full object-contain"
          />
        </div>
      </div>

      <div className="relative mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-5 px-7 sm:mt-12 sm:px-6 lg:mt-14 xl:grid-cols-[280px_minmax(0,1fr)] xl:items-center xl:gap-8 lg:px-8">
        <h3 className="text-xl font-bold leading-snug text-[#101828] sm:text-2xl">
          <span className="block whitespace-nowrap">Trusted by Businesses</span>
          <span className="block whitespace-nowrap">
            Across{" "}
            <span className="bg-linear-to-r from-[#06B98E] to-[#02B86B] bg-clip-text text-transparent">
              Pakistan:
            </span>
          </span>
        </h3>

        <div className="grid grid-cols-2 gap-y-5 sm:grid-cols-4 sm:gap-y-0">
          {highlights.map(({ value, target, detail }) => (
            <div
              key={value}
              className="flex min-h-24 flex-col items-center justify-center px-2 text-center sm:px-3"
            >
              <p className="text-lg font-bold leading-tight text-[#101828] sm:text-xl">
                {target !== undefined ? (
                  <AnimatedCounter target={target} label={value} />
                ) : (
                  value
                )}
              </p>
              <p className="mt-1.5 max-w-48 text-xs leading-5 text-[#475467] sm:text-sm">
                {detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
