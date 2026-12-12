"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowDown,
  Code2,
  Cpu,
  Globe2,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import { pages, serviceAnchors, serviceHref } from "@/lib/siteLinks";

const HeroSculptureCanvas = dynamic(
  () => import("@/components/HeroSculptureCanvas"),
  { ssr: false, loading: () => null }
);

const HERO_SCENES = [
  { id: "overview", label: "01 Overview" },
  { id: "infrastructure", label: "02 Infrastructure" },
  { id: "solutions", label: "03 Solutions" },
  { id: "advantage", label: "04 Why Orvix" },
  { id: "workflows", label: "05 Workflows" },
] as const;

const SCENE_DURATION_MS = 5200;

export default function HeroSection() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Sculpture position & scale choreographed to match the video transitions
  const sculptureConfig = [
    { offsetX: 0, offsetY: 0.02, scale: 0.88, opacity: 1 },        // 01: Center between ORVIX & STUDIO
    { offsetX: 0.34, offsetY: 0.04, scale: 0.9, opacity: 1 },      // 02: Right of infrastructure headline
    { offsetX: 0, offsetY: 0.0, scale: 0.55, opacity: 0.25 },      // 03: Ambient glow behind Core Solutions
    { offsetX: -0.35, offsetY: 0.02, scale: 0.9, opacity: 1 },     // 04: Left of Why Orvix
    { offsetX: 0.32, offsetY: -0.2, scale: 0.88, opacity: 0.85 },  // 05: Bottom-right ambient
  ][sceneIndex];

  return (
    <section
      id="home-hero"
      aria-label="Orvix Studio Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[calc(100svh-108px)] w-full flex-col justify-between overflow-hidden bg-[#04070D] text-white border-b border-white/10"
    >
      {/* Ambient #0175ED radial illumination */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(1, 117, 237, 0.16) 0%, rgba(1, 117, 237, 0.04) 38%, rgba(4, 7, 13, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Concentric #0175ED corner orbital arcs inspired by brand visual */}
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cornerArcTL" cx="0%" cy="0%" r="100%">
            <stop offset="55%" stopColor="#0175ED" stopOpacity="0" />
            <stop offset="92%" stopColor="#0175ED" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0175ED" stopOpacity="0.7" />
          </radialGradient>
          <radialGradient id="cornerArcBR" cx="100%" cy="100%" r="100%">
            <stop offset="55%" stopColor="#0175ED" stopOpacity="0" />
            <stop offset="92%" stopColor="#0175ED" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0175ED" stopOpacity="0.7" />
          </radialGradient>
        </defs>
        <circle cx="-40" cy="-40" r="340" stroke="url(#cornerArcTL)" strokeWidth="2" />
        <circle cx="-40" cy="-40" r="245" stroke="url(#cornerArcTL)" strokeWidth="1.5" />
        <circle cx="1480" cy="860" r="360" stroke="url(#cornerArcBR)" strokeWidth="2" />
        <circle cx="1480" cy="860" r="265" stroke="url(#cornerArcBR)" strokeWidth="1.5" />
      </svg>

      {/* Real-time 3D WebGL Sculptural Ribbon Knot in #0175ED */}
      <HeroSculptureCanvas
        offsetX={sculptureConfig.offsetX}
        offsetY={sculptureConfig.offsetY}
        scale={sculptureConfig.scale}
        opacity={sculptureConfig.opacity}
      />

      {/* Top Subtle Status Strip inside Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-6 sm:px-6 lg:px-8">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
          SECP-Registered Software House · Peshawar
        </span>

        <div className="hidden sm:flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
          <span>Web &amp; Apps</span>
          <span>ERP &amp; AI</span>
          <span>SEO Growth</span>
        </div>
      </div>

      {/* Main Dynamic Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-6 sm:px-6 sm:py-10 lg:px-8">
        {/* ============================================================
            SCENE 01: ORVIX [3D Sculpture] STUDIO
           ============================================================ */}
        {sceneIndex === 0 && (
          <div className="flex w-full flex-col justify-between gap-6 sm:gap-10 lg:gap-16 animate-[fadeIn_0.45s_ease-out]">
            <div className="relative flex flex-col items-center justify-center py-3 sm:py-14 lg:py-18">
              <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_minmax(260px,340px)_1fr]">
                <h1 className="font-display text-center text-5xl font-bold uppercase tracking-[0.14em] text-white sm:text-6xl md:text-7xl lg:text-right lg:text-[5.25rem] leading-none">
                  <span aria-hidden="true">ORVIX</span>
                  <span className="sr-only">
                    Orvix Studio — Software House in Peshawar for Websites, Apps, AI &amp; Business Growth
                  </span>
                </h1>
                <div className="h-20 sm:h-52 lg:h-56" aria-hidden="true" />
                <p
                  aria-hidden="true"
                  className="font-display text-center text-5xl font-bold uppercase tracking-[0.14em] text-[#0175ED] sm:text-6xl md:text-7xl lg:text-left lg:text-[5.25rem] leading-none"
                >
                  STUDIO
                </p>
              </div>
            </div>

            {/* Bottom Flanking Intro & CTAs */}
            <div className="grid grid-cols-1 items-end gap-6 border-t border-white/10 pt-6 md:grid-cols-[1.2fr_auto]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <a
                  href="#about"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-slate-300 transition hover:border-[#0175ED] hover:text-[#0175ED]"
                  aria-label="Scroll down to About section"
                >
                  <ArrowDown className="h-4 w-4" />
                </a>
                <p className="max-w-lg text-xs leading-6 text-slate-300 sm:text-sm">
                  Helping startups, growing businesses, and enterprises in Peshawar and worldwide
                  turn ideas into high-performing websites, mobile apps, ERP systems, AI automation,
                  and SEO growth.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <AnimatedButton
                  href={pages.services}
                  surface="dark"
                  variant="secondary"
                  size="md"
                  uppercase
                >
                  Explore Services
                </AnimatedButton>
                <AnimatedButton
                  href={pages.inquiry}
                  surface="dark"
                  size="md"
                  uppercase
                >
                  Start a Project
                </AnimatedButton>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            SCENE 02: DIGITAL INFRASTRUCTURE BUILT FOR REAL BUSINESS
           ============================================================ */}
        {sceneIndex === 1 && (
          <div className="flex w-full flex-col justify-between gap-12 animate-[fadeIn_0.45s_ease-out]">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0175ED]">
                02 / Engineering Infrastructure
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold uppercase leading-[1.06] tracking-tight text-white sm:text-5xl">
                Digital Infrastructure Built For{" "}
                <span className="text-[#0175ED]">Real Business</span>
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base">
                From high-converting corporate websites and e-commerce stores to custom ERP, CRM,
                and mobile ecosystems—built around your actual business operations, not generic templates.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <AnimatedButton
                  href="/contact-us#project-inquiry"
                  surface="dark"
                  size="md"
                  uppercase
                >
                  Get a Quote
                </AnimatedButton>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 lg:grid-cols-4">
              {[
                {
                  icon: Code2,
                  title: "Web Platforms",
                  desc: "Fast, SEO-ready websites & portals",
                  href: serviceHref(serviceAnchors.web),
                },
                {
                  icon: Layers,
                  title: "ERP & CRM",
                  desc: "Inventory, sales & operations systems",
                  href: serviceHref(serviceAnchors.erp),
                },
                {
                  icon: Smartphone,
                  title: "Mobile Apps",
                  desc: "Android & iOS customer experiences",
                  href: serviceHref(serviceAnchors.mobile),
                },
                {
                  icon: Cpu,
                  title: "AI & SEO",
                  desc: "Automation & search growth engines",
                  href: serviceHref(serviceAnchors.seo),
                },
              ].map(({ icon: Icon, title, desc, href }) => (
                <Link
                  key={title}
                  href={href}
                  className="rounded-xl border border-white/10 bg-black/45 p-4 backdrop-blur-md transition hover:border-[#0175ED]/70"
                >
                  <Icon className="h-4.5 w-4.5 text-[#0175ED]" aria-hidden="true" />
                  <p className="mt-2.5 text-xs font-bold uppercase tracking-wider text-white">
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{desc}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================
            SCENE 03: OUR CORE SOLUTIONS (4 GLASS CARDS)
           ============================================================ */}
        {sceneIndex === 2 && (
          <div className="relative flex w-full flex-col items-center justify-center py-6 animate-[fadeIn_0.45s_ease-out]">
            <div className="grid w-full grid-cols-1 items-center gap-5 lg:grid-cols-[1fr_auto_1fr]">
              <div className="space-y-4">
                <Link
                  href={serviceHref(serviceAnchors.web)}
                  className="block rounded-2xl border border-[#0175ED]/35 bg-[#0175ED]/8 p-5 backdrop-blur-md transition hover:border-[#0175ED]"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0175ED]">
                    01 / Web &amp; Commerce
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    Websites &amp; E-Commerce Stores
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-300">
                    Responsive, conversion-focused web platforms with payment gateways and order tracking.
                  </p>
                </Link>
                <Link
                  href={serviceHref(serviceAnchors.erp)}
                  className="block rounded-2xl border border-[#0175ED]/35 bg-[#0175ED]/8 p-5 backdrop-blur-md transition hover:border-[#0175ED]"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0175ED]">
                    02 / Business Systems
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    Custom Software, ERP &amp; CRM
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-300">
                    Tailored systems for reporting, inventory, HR, finance, and daily team workflows.
                  </p>
                </Link>
              </div>

              <div className="px-4 py-6 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Orvix Ecosystem
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                  Our Core <br />
                  <span className="text-[#0175ED]">Solutions</span>
                </h2>
                <div className="mt-5">
                  <AnimatedButton
                    href={pages.services}
                    surface="dark"
                    size="md"
                    uppercase
                  >
                    View All 8 Services
                  </AnimatedButton>
                </div>
              </div>

              <div className="space-y-4">
                <Link
                  href={serviceHref(serviceAnchors.mobile)}
                  className="block rounded-2xl border border-[#0175ED]/35 bg-[#0175ED]/8 p-5 backdrop-blur-md transition hover:border-[#0175ED]"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0175ED]">
                    03 / Mobile Products
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    Android &amp; iOS App Development
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-300">
                    Intuitive mobile apps keeping your customers, teams, and services connected anywhere.
                  </p>
                </Link>
                <Link
                  href={serviceHref(serviceAnchors.ai)}
                  className="block rounded-2xl border border-[#0175ED]/35 bg-[#0175ED]/8 p-5 backdrop-blur-md transition hover:border-[#0175ED]"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0175ED]">
                    04 / Automation &amp; Growth
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    AI Automation, SEO &amp; UI/UX
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-300">
                    Smart workflow automation paired with technical SEO, Google &amp; Meta ads, and branding.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            SCENE 04: WHY BUSINESSES CHOOSE ORVIX STUDIO
           ============================================================ */}
        {sceneIndex === 3 && (
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] animate-[fadeIn_0.45s_ease-out]">
            <div className="hidden lg:block" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0175ED]">
                04 / Studio Advantage
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold uppercase leading-[1.06] tracking-tight text-white sm:text-5xl">
                Why Businesses Choose{" "}
                <span className="text-[#0175ED]">Orvix Studio</span>
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Zap,
                    title: "Speed & Performance",
                    desc: "Fast-loading architectures engineered for real-world conversion.",
                  },
                  {
                    icon: Layers,
                    title: "Built to Scale",
                    desc: "Clean codebases designed to expand alongside your business.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "SECP Registered",
                    desc: "Accountable Peshawar headquarters serving Pakistan & globally.",
                  },
                  {
                    icon: Sparkles,
                    title: "End-to-End Support",
                    desc: "From discovery and UI design to launch, SEO, and maintenance.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="rounded-xl border border-white/10 bg-black/50 p-4 backdrop-blur-md"
                  >
                    <Icon className="h-4.5 w-4.5 text-[#0175ED]" aria-hidden="true" />
                    <h3 className="mt-2.5 text-sm font-bold text-white">{title}</h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            SCENE 05: BRING MODERN TECH INTO YOUR WORKFLOWS
           ============================================================ */}
        {sceneIndex === 4 && (
          <div className="flex w-full flex-col justify-between gap-12 animate-[fadeIn_0.45s_ease-out]">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0175ED]">
                05 / Ready To Launch
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold uppercase leading-[1.06] tracking-tight text-white sm:text-5xl">
                Bring Modern Tech Into Your{" "}
                <span className="text-[#0175ED]">Business Workflows</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Partner with an engineering and digital growth team that combines local accessibility
                in Peshawar with modern global standards.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <AnimatedButton
                  href={pages.inquiry}
                  surface="dark"
                  size="lg"
                  uppercase
                >
                  Start a Project
                </AnimatedButton>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs font-mono uppercase tracking-[0.14em] text-slate-300">
              <span>100+ Happy Clients</span>
              <span>150+ Projects Delivered</span>
              <span className="inline-flex items-center gap-1.5 text-[#0175ED]">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                Pakistan &amp; Worldwide
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Interactive Scene Switcher Bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Hero showcase scenes">
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === sceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSceneIndex(idx)}
                  className={`rounded-full px-3 py-1.5 font-mono text-[11px] font-medium transition cursor-pointer ${
                    isActive
                      ? "bg-[#0175ED] text-white"
                      : "text-slate-400 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  {scene.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-slate-400">
            {isPaused ? "Paused on hover" : "Auto-playing showcase"}
          </span>
        </div>
      </div>
    </section>
  );
}
