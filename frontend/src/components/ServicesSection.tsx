"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { serviceAnchors } from "@/lib/siteLinks";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Code2,
  Cpu,
  Database,
  Globe2,
  Palette,
  Search,
  ShoppingCart,
  Smartphone,
} from "lucide-react";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  icon: typeof Code2;
}

const services: ServiceItem[] = [
  {
    id: serviceAnchors.web,
    number: "01",
    title: "Web Design & Development",
    tag: "Websites · Portals",
    description:
      "We design and develop fast, mobile-friendly, SEO-ready websites that turn visitors into enquiries, sales, and long-term customers. From corporate websites and landing pages to custom portals and e-commerce platforms, every project is built to perform.",
    icon: Code2,
  },
  {
    id: serviceAnchors.software,
    number: "02",
    title: "Custom Software Development",
    tag: "Operations · APIs",
    description:
      "Need software that matches the way your business actually works? We build tailored systems for operations, reporting, customer management, workflows, inventory, and more.",
    icon: Database,
  },
  {
    id: serviceAnchors.mobile,
    number: "03",
    title: "Mobile App Development",
    tag: "Android · iOS",
    description:
      "We create intuitive Android and iOS mobile applications that keep your customers, teams, and services connected wherever they are.",
    icon: Smartphone,
  },
  {
    id: serviceAnchors.erp,
    number: "04",
    title: "ERP, CRM & Business Management Systems",
    tag: "ERP · CRM · Finance",
    description:
      "Manage sales, customers, finance, employees, inventory, and operations through smart business software. Our ERP and CRM solutions help reduce manual tasks and bring important information into one place.",
    icon: Globe2,
  },
  {
    id: serviceAnchors.ai,
    number: "05",
    title: "AI Apps & Automation",
    tag: "Workflows · AI",
    description:
      "Automate repetitive work, streamline customer support, organize data, and make faster decisions with practical AI-powered applications and business automation.",
    icon: Cpu,
  },
  {
    id: serviceAnchors.ecommerce,
    number: "06",
    title: "E-Commerce Development",
    tag: "Stores · Payments",
    description:
      "We build secure and easy-to-manage online stores with product management, payment gateway integration, order tracking, and conversion-focused design.",
    icon: ShoppingCart,
  },
  {
    id: serviceAnchors.seo,
    number: "07",
    title: "SEO & Digital Marketing",
    tag: "Search · Paid Ads",
    description:
      "A great website needs visibility. Our SEO, content, paid advertising, social media, and digital marketing services help your business reach the right audience and generate quality leads.",
    icon: Search,
  },
  {
    id: serviceAnchors.design,
    number: "08",
    title: "UI/UX & Graphic Design",
    tag: "Product UI · Brand",
    description:
      "We create user-friendly interfaces and strong visual identities, including logo design, branding, social media designs, brochures, and digital marketing campaigns.",
    icon: Palette,
  },
];

const DIAL_TICK_COUNT = 48;
const DIAL_TICKS = Array.from({ length: DIAL_TICK_COUNT }, (_, i) => {
  const angle = (i / DIAL_TICK_COUNT) * Math.PI * 2 - Math.PI / 2;
  const isMajor = i % 6 === 0;
  const rInner = isMajor ? 62 : 65;
  const rOuter = 72;
  return {
    x1: Number((80 + Math.cos(angle) * rInner).toFixed(2)),
    y1: Number((80 + Math.sin(angle) * rInner).toFixed(2)),
    x2: Number((80 + Math.cos(angle) * rOuter).toFixed(2)),
    y2: Number((80 + Math.sin(angle) * rOuter).toFixed(2)),
    isMajor,
  };
});

const ARC_RADIUS = 53;
const ARC_CIRCUMFERENCE = Number((2 * Math.PI * ARC_RADIUS).toFixed(2));

const ROW_HEIGHT = 120;
const REEL_WINDOW_HEIGHT = 360;
const MAX_INDEX = services.length - 1;
const SCROLL_RUNWAY_HEIGHT = `${services.length * 56 + 100}vh`;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function ServiceDial({
  items,
  progress,
  smoothTransition = false,
}: {
  items: ServiceItem[];
  progress: number;
  smoothTransition?: boolean;
}) {
  const maxIndex = Math.max(items.length - 1, 1);
  const ratio = clamp(progress / maxIndex, 0, 1);
  const dashOffset = Number((ARC_CIRCUMFERENCE * (1 - ratio)).toFixed(2));
  const rotationDeg = Number((progress * 45).toFixed(2));
  const transitionClass = smoothTransition ? "transition-all duration-300 ease-out" : "";

  return (
    <div className="relative flex h-32 w-32 items-center justify-center xl:h-36 xl:w-36">
      <svg viewBox="0 0 160 160" className="h-full w-full" aria-hidden="true">
        <g
          className={smoothTransition ? "transition-transform duration-300 ease-out" : undefined}
          style={{
            transform: `rotate(${rotationDeg}deg)`,
            transformOrigin: "80px 80px",
          }}
        >
          {DIAL_TICKS.map((tick, idx) => (
            <line
              key={idx}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={tick.isMajor ? "rgba(255,255,255,0.42)" : "rgba(255,255,255,0.16)"}
              strokeWidth={tick.isMajor ? 1.4 : 1}
              strokeLinecap="round"
            />
          ))}
        </g>

        <circle
          cx="80"
          cy="80"
          r={ARC_RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1.25"
        />

        <circle
          cx="80"
          cy="80"
          r={ARC_RADIUS}
          fill="none"
          stroke="#0175ED"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray={ARC_CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 80 80)"
          className={
            smoothTransition ? "transition-[stroke-dashoffset] duration-300 ease-out" : undefined
          }
        />
      </svg>

      <div className="pointer-events-none absolute flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] shadow-[0_0_30px_rgba(1,117,237,0.16)] backdrop-blur-sm xl:h-[72px] xl:w-[72px]">
        {items.map((service, index) => {
          const Icon = service.icon;
          const dist = index - progress;
          const absDist = Math.abs(dist);
          const opacity = clamp(1 - absDist * 1.8, 0, 1);
          const scale = 1 - Math.min(absDist, 1) * 0.35;
          const translateY = clamp(dist * 12, -14, 14);

          return (
            <span
              key={service.number}
              className={`absolute inset-0 flex items-center justify-center text-white ${transitionClass}`}
              style={{
                opacity,
                transform: `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`,
              }}
            >
              <Icon className="h-6 w-6 xl:h-7 xl:w-7" strokeWidth={1.75} aria-hidden="true" />
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const [smoothProgress, setSmoothProgress] = useState(0);
  const [mobileSelectedIndex, setMobileSelectedIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const publishedProgressRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  const publishProgress = useCallback((progress: number, force = false) => {
    if (force || Math.abs(progress - publishedProgressRef.current) >= 0.03) {
      publishedProgressRef.current = progress;
      setSmoothProgress(progress);
    }
  }, []);

  const computeScrollProgress = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return 0;

    const rect = el.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 1) return 0;

    const fraction = clamp(-rect.top / scrollable, 0, 1);
    return fraction * MAX_INDEX;
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

    const stepAnimation = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0005 || reducedMotion) {
        currentProgressRef.current = target;
        publishProgress(target, true);
        rafIdRef.current = null;
        return;
      }

      const next = current + diff * 0.16;
      currentProgressRef.current = next;
      publishProgress(next);
      rafIdRef.current = window.requestAnimationFrame(stepAnimation);
    };

    const handleScrollOrResize = () => {
      if (!isDesktop()) return;
      targetProgressRef.current = computeScrollProgress();

      if (reducedMotion) {
        currentProgressRef.current = targetProgressRef.current;
        publishProgress(targetProgressRef.current, true);
        return;
      }

      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(stepAnimation);
      }
    };

    handleScrollOrResize();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [computeScrollProgress, publishProgress]);

  const scrollToService = useCallback((index: number) => {
    const clampedIndex = clamp(index, 0, MAX_INDEX);
    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 1 || MAX_INDEX === 0) {
      targetProgressRef.current = clampedIndex;
      currentProgressRef.current = clampedIndex;
      publishProgress(clampedIndex, true);
      return;
    }

    const sectionTop = window.scrollY + rect.top;
    const targetY = sectionTop + (clampedIndex / MAX_INDEX) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, [publishProgress]);

  useEffect(() => {
    const focusServiceFromHash = () => {
      const id = window.location.hash.replace("#", "");
      const index = services.findIndex((service) => service.id === id);
      if (index < 0) return;
      setMobileSelectedIndex(index);
      scrollToService(index);
    };

    focusServiceFromHash();
    const timer = window.setTimeout(focusServiceFromHash, 120);
    window.addEventListener("hashchange", focusServiceFromHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", focusServiceFromHash);
    };
  }, [scrollToService]);

  const clampedProgress = clamp(smoothProgress, 0, MAX_INDEX);
  const activeIndex = clamp(Math.round(clampedProgress), 0, MAX_INDEX);
  const activeService = services[activeIndex] ?? services[0];

  const centerOffset = REEL_WINDOW_HEIGHT / 2 - ROW_HEIGHT / 2;
  const trackTranslateY = centerOffset - clampedProgress * ROW_HEIGHT;

  const detailDelta = activeIndex - clampedProgress;
  const detailOpacity = clamp(1 - Math.abs(detailDelta) * 1.45, 0.22, 1);
  const detailTranslateY = detailDelta * 18;

  const mobileActiveService = services[clamp(mobileSelectedIndex, 0, MAX_INDEX)] ?? services[0];

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="Our Services"
      style={{ "--services-scroll-runway": SCROLL_RUNWAY_HEIGHT } as React.CSSProperties}
      className="services-scroll-runway relative scroll-mt-24 bg-(--surface-contrast) text-(--text-on-contrast) border-b border-white/10"
    >
      <div className="pointer-events-none absolute top-24 left-0">
        {services.map((service) => (
          <span id={service.id} key={service.id} className="block h-px w-px" />
        ))}
      </div>
      {/* Subtle Ambient #0175ED Radial Illumination */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(1, 117, 237, 0.36) 0%, rgba(1, 117, 237, 0.05) 55%, transparent 75%)",
          }}
        />
      </div>

      {/* =========================================================
          DESKTOP STICKY SCROLL REEL (lg+)
          ========================================================= */}
      <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-hidden">
        <div className="relative mx-auto flex h-full w-full max-w-7xl flex-col px-6 pt-20 pb-8 xl:px-8 xl:pt-24 xl:pb-10">
          {/* Compact Editorial Header */}
          <div className="shrink-0 flex items-end justify-between gap-8 border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0175ED]">
                02 / Services Overview
              </p>
              <h2 className="mt-1.5 text-3xl font-bold tracking-[-0.025em] text-white xl:text-4xl">
                Our Services
              </h2>
            </div>

            <p className="max-w-md text-right text-xs leading-5 text-slate-400 xl:text-sm">
              We deliver modern digital solutions to help your business grow, automate operations,
              and reach more customers.
            </p>
          </div>

          {/* Main 3-Column Choreographed Stage */}
          <div className="flex min-h-0 flex-1 items-center py-4">
            <div className="grid w-full grid-cols-[180px_minmax(0,1.45fr)_minmax(0,1fr)] items-center gap-8 xl:grid-cols-[200px_minmax(0,1.5fr)_minmax(0,1fr)] xl:gap-12">
              {/* Column 1: Symmetrical Dial Column */}
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="flex h-7 items-center gap-2.5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Service
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#0175ED]">
                    {activeService.number} / {String(services.length).padStart(2, "0")}
                  </span>
                </div>

                <ServiceDial items={services} progress={clampedProgress} />

                <div className="flex h-7 items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToService(activeIndex - 1)}
                    disabled={activeIndex <= 0}
                    aria-label="Previous service"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-slate-300 transition hover:border-[#0175ED]/70 hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToService(activeIndex + 1)}
                    disabled={activeIndex >= MAX_INDEX}
                    aria-label="Next service"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-slate-300 transition hover:border-[#0175ED]/70 hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Column 2: Vertical Masked Title Reel */}
              <div
                className="relative overflow-hidden"
                style={{
                  height: `${REEL_WINDOW_HEIGHT}px`,
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 16%, #000 33%, #000 67%, rgba(0,0,0,0.45) 84%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 16%, #000 33%, #000 67%, rgba(0,0,0,0.45) 84%, transparent 100%)",
                }}
              >
                <div
                  className="will-change-transform"
                  style={{
                    transform: `translate3d(0, ${trackTranslateY.toFixed(2)}px, 0)`,
                  }}
                >
                  {services.map((service, index) => {
                    const dist = Math.abs(index - clampedProgress);
                    const opacity = clamp(1 - Math.min(dist, 1.15) * 0.74, 0.14, 1);
                    const scale = 1 - Math.min(dist, 1.4) * 0.055;
                    const isActive = index === activeIndex;

                    return (
                      <div
                        key={service.number}
                        style={{ height: `${ROW_HEIGHT}px` }}
                        className="flex items-center"
                      >
                        <button
                          type="button"
                          onClick={() => scrollToService(index)}
                          aria-current={isActive ? "true" : undefined}
                          className="group w-full text-left focus:outline-none cursor-pointer"
                          style={{
                            opacity,
                            transform: `scale(${scale.toFixed(4)})`,
                            transformOrigin: "left center",
                          }}
                        >
                          <span
                            className={`block font-display text-[26px] font-bold uppercase leading-[1.06] tracking-[-0.025em] transition-colors xl:text-[34px] ${
                              isActive
                                ? "text-white"
                                : "text-slate-200 group-hover:text-white"
                            }`}
                          >
                            {service.title}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Column 3: Active Service Narrative & Link */}
              <div className="relative flex flex-col justify-center">
                <div
                  style={{
                    opacity: detailOpacity,
                    transform: `translate3d(0, ${detailTranslateY.toFixed(2)}px, 0)`,
                  }}
                >
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0175ED]/35 bg-[#0175ED]/12 px-3 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0175ED]" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-sky-300">
                      {activeService.number} · {activeService.tag}
                    </span>
                  </div>

                  <p className="mt-5 text-[15px] leading-7 text-slate-300 xl:text-base xl:leading-7">
                    {activeService.description}
                  </p>

                  <div className="mt-6">
                    <Link
                      href="/contact-us#project-inquiry"
                      className="group/link inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#3898FF] transition hover:text-white"
                    >
                      <span>Discuss this service</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE & TABLET INTERACTIVE DIAL + LIST (< lg)
          ========================================================= */}
      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:hidden">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0175ED]">
            02 / Services Overview
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            We deliver modern digital solutions to help your business grow, automate operations,
            and reach more customers.
          </p>
        </div>

        {/* Active Spotlight Dial Card */}
        <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.03] p-6 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
            <div className="shrink-0">
              <ServiceDial
                items={services}
                progress={clamp(mobileSelectedIndex, 0, MAX_INDEX)}
                smoothTransition
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-sky-300">
                  {mobileActiveService.number} · {mobileActiveService.tag}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMobileSelectedIndex((prev) => Math.max(0, prev - 1))}
                    disabled={mobileSelectedIndex <= 0}
                    aria-label="Previous service"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition hover:text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileSelectedIndex((prev) => Math.min(MAX_INDEX, prev + 1))}
                    disabled={mobileSelectedIndex >= MAX_INDEX}
                    aria-label="Next service"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition hover:text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-white">
                {mobileActiveService.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {mobileActiveService.description}
              </p>
              <Link
                href="/contact-us#project-inquiry"
                className="group/link mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#3898FF] hover:text-white"
              >
                <span>Discuss this service</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Selectable Service Index List */}
        <div className="mt-4 hidden grid-cols-1 gap-2.5 sm:grid sm:grid-cols-2">
          {services.map((service, index) => {
            const isSelected = index === clamp(mobileSelectedIndex, 0, MAX_INDEX);
            const Icon = service.icon;
            return (
              <button
                key={service.number}
                type="button"
                onClick={() => setMobileSelectedIndex(index)}
                className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition cursor-pointer ${
                  isSelected
                    ? "border-[#0175ED]/70 bg-[#0175ED]/12 text-white"
                    : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      isSelected
                        ? "border-[#0175ED] bg-[#0175ED] text-white"
                        : "border-white/12 bg-white/[0.04] text-slate-300"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="truncate font-display text-sm font-bold uppercase tracking-tight">
                    {service.title}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-xs opacity-70">{service.number}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
