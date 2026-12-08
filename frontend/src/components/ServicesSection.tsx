"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Code2,
  Database,
  Globe2,
  Palette,
  Search,
  ShoppingCart,
  Smartphone,
} from "lucide-react";

const services = [
  {
    title: "Web Design & Development",
    description:
      "We design and develop fast, mobile-friendly, SEO-ready websites that turn visitors into enquiries, sales, and long-term customers. From corporate websites and landing pages to custom portals and e-commerce platforms, every project is built to perform.",
    icon: Code2,
  },
  {
    title: "Custom Software Development",
    description:
      "Need software that matches the way your business actually works? We build tailored systems for operations, reporting, customer management, workflows, inventory, and more.",
    icon: Database,
  },
  {
    title: "Mobile App Development",
    description:
      "We create intuitive Android and iOS mobile applications that keep your customers, teams, and services connected wherever they are.",
    icon: Smartphone,
  },
  {
    title: "ERP, CRM & Business Management Systems",
    description:
      "Manage sales, customers, finance, employees, inventory, and operations through smart business software. Our ERP and CRM solutions help reduce manual tasks and bring important information into one place.",
    icon: Globe2,
  },
  {
    title: "AI Apps & Automation",
    description:
      "Automate repetitive work, streamline customer support, organize data, and make faster decisions with practical AI-powered applications and business automation.",
    icon: Bot,
  },
  {
    title: "E-Commerce Development",
    description:
      "We build secure and easy-to-manage online stores with product management, payment gateway integration, order tracking, and conversion-focused design.",
    icon: ShoppingCart,
  },
  {
    title: "SEO & Digital Marketing",
    description:
      "A great website needs visibility. Our SEO, content, paid advertising, social media, and digital marketing services help your business reach the right audience and generate quality leads.",
    icon: Search,
  },
  {
    title: "UI/UX & Graphic Design",
    description:
      "We create user-friendly interfaces and strong visual identities, including logo design, branding, social media designs, brochures, and digital marketing campaigns.",
    icon: Palette,
  },
];

export default function ServicesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(1);
  const pageCount = Math.max(1, services.length - cardsPerPage + 1);

  const getCardStep = (track: HTMLDivElement) => {
    const firstCard = track.firstElementChild;
    if (!(firstCard instanceof HTMLElement)) return track.clientWidth;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const updateLayout = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const width = window.innerWidth;
    const visibleCards = width >= 1024 ? 3 : width >= 640 ? 2 : 1;
    const nextPageCount = Math.max(1, services.length - visibleCards + 1);
    setCardsPerPage(visibleCards);
    setActivePage(Math.min(nextPageCount - 1, Math.round(track.scrollLeft / getCardStep(track))));
  }, []);

  useEffect(() => {
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, [updateLayout]);

  const scrollToCard = (cardIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const nextIndex = Math.max(0, Math.min(pageCount - 1, cardIndex));
    track.scrollTo({ left: nextIndex * getCardStep(track), behavior: "smooth" });
    setActivePage(nextIndex);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setActivePage(
      Math.min(pageCount - 1, Math.round(track.scrollLeft / getCardStep(track)))
    );
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-white py-16 text-[#101828] sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#00B8FF]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-7 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#075BFF]">
            <span>Services Overview</span>
            <span className="h-px w-14 bg-linear-to-r from-[#00B8FF] to-transparent" />
          </div>
          <h2
            id="services-heading"
            className="text-4xl font-semibold tracking-tight text-[#102B4E] sm:text-5xl lg:text-6xl"
          >
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-[#475467] sm:text-lg">
            We deliver modern digital solutions to help your business grow, automate operations,
            and reach more customers.
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scrollToCard(activePage - 1)}
            disabled={activePage === 0}
            aria-label="Previous services"
            className="absolute -left-5 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4EAF0] bg-white text-[#075BFF] shadow-lg transition hover:-translate-x-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-35 lg:flex xl:-left-16"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 scrollbar-none [&::-webkit-scrollbar]:hidden sm:gap-5"
            aria-label="Our services"
          >
            {services.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="group flex min-h-90 w-full shrink-0 snap-start flex-col rounded-[22px] border border-[#E5EAF0] bg-white p-6 shadow-[0_12px_36px_rgba(16,42,78,0.06)] transition duration-300 hover:-translate-y-2 hover:border-[#B8D7FF] hover:shadow-[0_22px_48px_rgba(16,42,78,0.12)] sm:min-h-95 sm:w-[calc((100%-20px)/2)] sm:p-7 lg:w-[calc((100%-40px)/3)]"
              >
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#EAF4FF] text-[#075BFF] ring-1 ring-[#D3E5FF] transition duration-300 group-hover:scale-105 group-hover:bg-[#DFEEFF]">
                  <Icon className="h-8 w-8" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold leading-snug tracking-tight text-[#102B4E] sm:text-[22px]">
                  {title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#475467] sm:text-base sm:leading-7">
                  {description}
                </p>
                <Link
                  href="/contact-us#project-inquiry"
                  className="group/link mt-6 inline-flex w-fit flex-col items-start gap-1 text-base font-semibold text-[#075BFF] transition hover:text-[#0647C7]"
                >
                  <span className="inline-flex items-center gap-3">
                    Learn More
                    <ArrowRight className="h-5 w-5 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToCard(activePage + 1)}
            disabled={activePage >= pageCount - 1}
            aria-label="Next services"
            className="absolute -right-5 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4EAF0] bg-white text-[#075BFF] shadow-lg transition hover:translate-x-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-35 lg:flex xl:-right-16"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToCard(activePage - 1)}
            disabled={activePage === 0}
            aria-label="Previous service"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4EAF0] bg-white text-[#075BFF] shadow-md transition hover:-translate-x-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-35 lg:hidden"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex justify-center gap-2.5" aria-label="Services pages">
          {Array.from({ length: pageCount }, (_, page) => (
            <button
              key={page}
              type="button"
              onClick={() => scrollToCard(page)}
              aria-label={`Go to service ${page + 1}`}
              aria-current={activePage === page ? "true" : undefined}
              className={`h-3 w-3 rounded-full transition-all ${
                activePage === page
                  ? "scale-110 bg-[#08D991]"
                  : "bg-[#DCE3EA] hover:bg-[#AEBCC9]"
              }`}
            />
          ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToCard(activePage + 1)}
            disabled={activePage >= pageCount - 1}
            aria-label="Next service"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4EAF0] bg-white text-[#075BFF] shadow-md transition hover:translate-x-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-35 lg:hidden"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-9 flex justify-center sm:mt-10">
          <Link
            href="/#services"
            className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#00B8FF] to-[#075BFF] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,120,255,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,120,255,0.28)] focus:outline-none focus:ring-4 focus:ring-[#00B8FF]/25"
          >
            Explore Our Services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
