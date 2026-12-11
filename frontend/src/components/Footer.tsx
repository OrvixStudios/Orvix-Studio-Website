"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { GlossyActionButton } from "@/components/GlossyContactButton";
import { pages, serviceAnchors, serviceHref } from "@/lib/siteLinks";

// Precomputed ISO/IEC 18004 Version 2-M QR Matrix encoding "https://wa.me/923208334558"
const WHATSAPP_QR_ROWS = [
  "1111111010110101001111111",
  "1000001001101010101000001",
  "1011101000101000101011101",
  "1011101011010101001011101",
  "1011101010010101001011101",
  "1000001010100110001000001",
  "1111111010101010101111111",
  "0000000011100000100000000",
  "1000101111010010111111001",
  "1011010111101001000011010",
  "0110111010010001010111100",
  "0000100000001001100100110",
  "1001011111101011101001111",
  "1110010001001101000010010",
  "0001001010110101001111100",
  "0010110110010010011110110",
  "1111011000110011111111100",
  "0000000010111100100010000",
  "1111111010011100101010000",
  "1000001001011011100011111",
  "1011101010000010111111100",
  "1011101000111101011100111",
  "1011101000111010111001010",
  "1000001001111001001111110",
  "1111111011100011011000111",
];

const QR_MODULES_PATH = WHATSAPP_QR_ROWS.flatMap((row, r) =>
  Array.from(row).map((cell, c) => (cell === "1" ? `M${c},${r}h1v1h-1z` : ""))
)
  .filter(Boolean)
  .join("");

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

const footerColumns: { heading: string; links: FooterLinkItem[] }[] = [
  {
    heading: "Explore",
    links: [
      { label: "Home", href: pages.home },
      { label: "About Us", href: pages.about },
      { label: "Services", href: pages.services },
      { label: "Process", href: pages.process },
      { label: "Our Work", href: pages.work },
      { label: "FAQs", href: pages.faqs },
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us" },
      { label: "Services", href: "/services" },
      { label: "Process", href: "/#process" },
      { label: "Our Work", href: "/#local-proof" },
      { label: "Careers", href: "/careers" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "Web Development", href: serviceHref(serviceAnchors.web) },
      { label: "Custom Software", href: serviceHref(serviceAnchors.software) },
      { label: "Mobile Apps", href: serviceHref(serviceAnchors.mobile) },
      { label: "ERP & CRM", href: serviceHref(serviceAnchors.erp) },
      { label: "AI Automation", href: serviceHref(serviceAnchors.ai) },
      { label: "E-Commerce", href: serviceHref(serviceAnchors.ecommerce) },
      { label: "SEO & Marketing", href: serviceHref(serviceAnchors.seo) },
      { label: "UI/UX Design", href: serviceHref(serviceAnchors.design) },
      { label: "Web Development", href: "/services#web-platforms" },
      { label: "Custom Software", href: "/services#business-automation" },
      { label: "Mobile Apps", href: "/services#mobile-apps" },
      { label: "AI Automation", href: "/services#ai-workflows" },
      { label: "SEO & Marketing", href: "/services#seo-growth" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Contact Us", href: pages.contact },
      { label: "Start a Project", href: pages.inquiry },
      { label: "WhatsApp", href: "https://wa.me/923208334558", external: true },
      { label: "Instagram", href: "https://instagram.com/orvix2026", external: true },
      { label: "Facebook", href: "https://facebook.com/orvixstudios", external: true },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
    ],
  },
];

function WhatsAppQRCode() {
  return (
    <svg
      viewBox="-2 -2 29 29"
      className="h-full w-full"
      shapeRendering="crispEdges"
      role="img"
      aria-label="QR code to chat with Orvix Studio on WhatsApp"
    >
      <rect x="-2" y="-2" width="29" height="29" fill="#FFFFFF" />
      <path d={QR_MODULES_PATH} fill="#070B12" />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-30 w-full overflow-hidden border-t border-white/10 bg-[#05070E] text-[#F8FAFC]"
    >
      {/* Atmospheric Radial Glow Backdrop (Single-Hue Orvix Blue #0175ED) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 68% 85% at 14% 92%, rgba(1, 117, 237, 0.36) 0%, rgba(11, 56, 138, 0.22) 38%, rgba(5, 7, 14, 0) 74%)",
            "radial-gradient(circle 420px at 10% 34%, rgba(1, 117, 237, 0.14) 0%, transparent 72%)",
          ].join(", "),
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <h2 className="sr-only">Footer Navigation</h2>
        {/* Top Row: QR Block, 3 Navigation Columns, Top-Right Scroll-to-Top Circle */}
        <div
          className={`relative flex flex-col gap-12 transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:flex-row lg:items-start lg:justify-between lg:gap-10 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {/* Left: Scannable WhatsApp QR Card */}
          <a
            href="https://wa.me/923208334558"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3 pr-5 backdrop-blur-sm transition-all duration-200 hover:border-[#0175ED]/55 hover:bg-white/[0.06]"
          >
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white p-1 shadow-[0_10px_28px_rgba(1,117,237,0.28)] ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-[1.04] sm:h-[72px] sm:w-[72px]">
              <WhatsAppQRCode />
            </div>
            <div className="text-xs leading-relaxed text-slate-300/85 sm:text-[13px]">
              <p className="font-medium text-white/95">Scan this QR code to</p>
              <p className="text-slate-400 transition-colors group-hover:text-white/90">
                chat on WhatsApp.
              </p>
            </div>
          </a>

          {/* Middle: 3 Clean Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-14 lg:gap-20">
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <h3 className="mb-3.5 text-xs font-medium tracking-wide text-slate-400">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-white/88 transition-colors duration-200 hover:text-[#60A5FA]"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="inline-block text-white/88 transition-colors duration-200 hover:text-[#60A5FA]"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Top-Right Circular Scroll-to-Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="absolute right-0 top-0 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-all duration-200 hover:border-[#0175ED]/80 hover:bg-[#0175ED]/20 hover:text-white lg:static"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Meta & Legal Row (Positioned cleanly above the giant wordmark) */}
        <div
          className={`mt-14 flex flex-col justify-between gap-2.5 text-xs text-white/50 transition-all delay-100 duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:mt-20 sm:flex-row sm:items-center sm:pr-16 lg:mt-24 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <p>
            All rights reserved. &copy; {new Date().getFullYear()}{" "}
            <span className="text-white/75">Orvix Studio</span>
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <GlossyActionButton
              icon="location"
              label="Peshawar, Pakistan"
              href={pages.work}
              variant="inline"
              size="xs"
              className="transition-colors hover:text-white/90"
            />
            <span aria-hidden="true" className="text-white/25">
              &middot;
            </span>
            <GlossyActionButton
              icon="email"
              label="orviixstudio.bussiness@gmail.com"
              href="mailto:orviixstudio.bussiness@gmail.com"
              variant="inline"
              size="xs"
              className="transition-colors hover:text-white/90"
            />
            <span aria-hidden="true" className="text-white/25">
              &middot;
            </span>
            <GlossyActionButton
              icon="phone"
              label="+92 320 8334558"
              href="tel:+923208334558"
              variant="inline"
              size="xs"
              className="transition-colors hover:text-white/90"
            />
          </div>
        </div>

        {/* Signature Oversized Clipped Brand Wordmark */}
        <div
          aria-hidden="true"
          className={`pointer-events-none mt-7 select-none transition-all delay-150 duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:mt-9 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div className="-mb-[0.18em] flex w-full justify-center text-center font-display text-[clamp(2.65rem,13.6vw,11.6rem)] font-bold leading-[0.86] tracking-[-0.04em] whitespace-nowrap">
            <span className="bg-linear-to-b from-white via-white/95 to-white/55 bg-clip-text text-transparent">
              Orvix Studio
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
