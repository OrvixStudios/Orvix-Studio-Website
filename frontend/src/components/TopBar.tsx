"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { GlossyActionButton } from "@/components/GlossyContactButton";

const MOBILE_TAGLINE_LINES = [
  "Custom Websites & Web Apps",
  "Mobile Apps for iOS & Android",
  "Custom Software & ERP Systems",
  "AI Workflows & Automation",
  "SEO & Digital Growth Marketing",
];

export default function TopBar() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(1);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // Reduced-motion users should see the complete tagline immediately.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCharIndex(MOBILE_TAGLINE_LINES[0].length);
      return;
    }

    const currentLine = MOBILE_TAGLINE_LINES[lineIndex];
    let timeoutId: number;

    if (charIndex < currentLine.length) {
      timeoutId = window.setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 55);
    } else {
      timeoutId = window.setTimeout(() => {
        setLineIndex((prev) => (prev + 1) % MOBILE_TAGLINE_LINES.length);
        setCharIndex(1);
      }, 1600);
    }

    return () => window.clearTimeout(timeoutId);
  }, [lineIndex, charIndex]);

  const currentText = MOBILE_TAGLINE_LINES[lineIndex].slice(0, charIndex);

  return (
    <div className="site-topbar w-full bg-[#060A13] border-b border-white/8 text-[11px] sm:text-xs text-slate-300 py-2 px-4 sm:px-6 lg:px-8 z-50 relative">
      {/* Mobile Single-Line Letter-by-Letter Typewriter Animation (5 Rotating Service Lines) */}
      <div className="flex min-w-0 md:hidden items-center justify-center min-h-[18px]">
        <Link
          href="/services"
          aria-label={MOBILE_TAGLINE_LINES[lineIndex]}
          className="inline-flex min-w-0 max-w-full items-center justify-center gap-1.5 text-[11px] font-medium tracking-wide text-slate-200 hover:text-white transition-colors"
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3898FF] shadow-[0_0_8px_#0175ED]"
            aria-hidden="true"
          />
          <span className="min-w-0 truncate">{currentText}</span>
          <span
            className="inline-block w-[1.5px] h-3 bg-[#3898FF] animate-pulse"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Desktop TopBar: Location, Call, WhatsApp & Email */}
      <div className="hidden md:flex max-w-7xl mx-auto flex-wrap items-center justify-between gap-y-1.5 gap-x-4">
        {/* Left Side: Location */}
        <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1">
          <GlossyActionButton
            icon="location"
            label="Peshawar, Pakistan"
            href="/#local-proof"
            variant="inline"
            size="xs"
            className="text-slate-300 hover:text-white"
          />
        </div>

        {/* Right Side: Call, WhatsApp & Email */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-3.5 gap-y-1">
          <GlossyActionButton
            icon="phone"
            label="+92 320 8334558"
            href="tel:+923208334558"
            variant="inline"
            size="xs"
            className="text-slate-300 hover:text-white"
          />

          <span className="text-white/20" aria-hidden="true">/</span>

          <GlossyActionButton
            icon="whatsapp"
            label="WhatsApp"
            href="https://wa.me/923208334558"
            variant="inline"
            size="xs"
            external
            className="text-slate-300 hover:text-white"
          />

          <span className="text-white/20" aria-hidden="true">/</span>

          <GlossyActionButton
            icon="email"
            label="orviixstudio.bussiness@gmail.com"
            href="mailto:orviixstudio.bussiness@gmail.com"
            variant="inline"
            size="xs"
            className="text-slate-300 hover:text-white"
          />
        </div>
      </div>
    </div>
  );
}
