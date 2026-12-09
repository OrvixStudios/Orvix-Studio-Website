"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Globe2,
  Palette,
  Search,
  ShoppingCart,
  Smartphone,
} from "lucide-react";

type ServiceCategory = "all" | "engineering" | "systems" | "growth";

interface ServiceItem {
  number: string;
  title: string;
  category: Exclude<ServiceCategory, "all">;
  tag: string;
  description: string;
  icon: typeof Code2;
}

const services: ServiceItem[] = [
  {
    number: "01",
    title: "Web Design & Development",
    category: "engineering",
    tag: "Websites · Portals",
    description:
      "We design and develop fast, mobile-friendly, SEO-ready websites that turn visitors into enquiries, sales, and long-term customers. From corporate websites and landing pages to custom portals and e-commerce platforms, every project is built to perform.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Custom Software Development",
    category: "systems",
    tag: "Operations · APIs",
    description:
      "Need software that matches the way your business actually works? We build tailored systems for operations, reporting, customer management, workflows, inventory, and more.",
    icon: Database,
  },
  {
    number: "03",
    title: "Mobile App Development",
    category: "engineering",
    tag: "Android · iOS",
    description:
      "We create intuitive Android and iOS mobile applications that keep your customers, teams, and services connected wherever they are.",
    icon: Smartphone,
  },
  {
    number: "04",
    title: "ERP, CRM & Business Management Systems",
    category: "systems",
    tag: "ERP · CRM · Finance",
    description:
      "Manage sales, customers, finance, employees, inventory, and operations through smart business software. Our ERP and CRM solutions help reduce manual tasks and bring important information into one place.",
    icon: Globe2,
  },
  {
    number: "05",
    title: "AI Apps & Automation",
    category: "systems",
    tag: "Workflows · AI",
    description:
      "Automate repetitive work, streamline customer support, organize data, and make faster decisions with practical AI-powered applications and business automation.",
    icon: Cpu,
  },
  {
    number: "06",
    title: "E-Commerce Development",
    category: "engineering",
    tag: "Stores · Payments",
    description:
      "We build secure and easy-to-manage online stores with product management, payment gateway integration, order tracking, and conversion-focused design.",
    icon: ShoppingCart,
  },
  {
    number: "07",
    title: "SEO & Digital Marketing",
    category: "growth",
    tag: "Search · Paid Ads",
    description:
      "A great website needs visibility. Our SEO, content, paid advertising, social media, and digital marketing services help your business reach the right audience and generate quality leads.",
    icon: Search,
  },
  {
    number: "08",
    title: "UI/UX & Graphic Design",
    category: "growth",
    tag: "Product UI · Brand",
    description:
      "We create user-friendly interfaces and strong visual identities, including logo design, branding, social media designs, brochures, and digital marketing campaigns.",
    icon: Palette,
  },
];

const categories: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All Capabilities" },
  { id: "engineering", label: "Web & Mobile" },
  { id: "systems", label: "Custom Software & AI" },
  { id: "growth", label: "SEO & Design" },
];

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");

  const visibleServices =
    activeCategory === "all"
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-(--surface-canvas) py-16 text-(--text-primary) sm:py-20 lg:py-24 border-b border-(--border-subtle)"
    >
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Editorial Header + Category Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-(--brand-accent-text)">
              02 / Services Overview
            </p>
            <h2
              id="services-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.025em] text-(--text-primary) sm:text-4xl lg:text-5xl"
            >
              Our Services
            </h2>
            <p className="mt-3 text-sm leading-6 text-(--text-secondary) sm:text-base sm:leading-7">
              We deliver modern digital solutions to help your business grow, automate operations,
              and reach more customers.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter services by discipline"
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#0175ED] text-white shadow-sm"
                      : "border border-(--border-subtle) bg-(--surface-subtle) text-(--text-secondary) hover:border-(--border-strong) hover:text-(--text-primary)"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Architectural Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 ${
            visibleServices.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {visibleServices.map(({ number, title, tag, description, icon: Icon }) => (
            <article
              key={title}
              className="group flex flex-col justify-between rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-6 shadow-(--shadow-card) transition-all duration-200 hover:-translate-y-1 hover:border-[#0175ED]/55 hover:shadow-(--shadow-card-hover)"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-(--accent-soft-border) bg-(--accent-soft) text-[#0175ED] transition-colors group-hover:bg-[#0175ED] group-hover:text-white group-hover:border-transparent">
                    <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-medium text-(--text-muted)">
                    {number}
                  </span>
                </div>

                <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-(--brand-accent-text)">
                  {tag}
                </p>
                <h3 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-(--text-primary)">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-(--text-muted)">
                  {description}
                </p>
              </div>

              <div className="mt-6 border-t border-(--border-subtle) pt-4">
                <Link
                  href="/contact-us#project-inquiry"
                  className="group/link inline-flex items-center gap-2 text-xs font-semibold text-(--brand-accent-text) transition hover:underline"
                >
                  <span>Discuss this service</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Meaningful CTA (Replaces self-referential #services link) */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <Link
            href="/contact-us#project-inquiry"
            className="group inline-flex items-center gap-2 rounded-full bg-[#0175ED] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(1,117,237,0.24)] transition hover:brightness-110 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#0175ED]/25"
          >
            <span>Request a Custom Proposal</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
