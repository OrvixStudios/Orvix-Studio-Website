"use client";

import React, { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";

const WELCOME_STORAGE_KEY = "orvix_welcome_dismissed";

function subscribeToWelcome(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("orvix-welcome-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("orvix-welcome-change", callback);
  };
}

function getWelcomeSnapshot() {
  try {
    return window.localStorage.getItem(WELCOME_STORAGE_KEY) !== "true";
  } catch {
    return true;
  }
}

export default function WelcomeScreen() {
  const storedIsOpen = useSyncExternalStore(subscribeToWelcome, getWelcomeSnapshot, () => false);
  const [dismissedInMemory, setDismissedInMemory] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const isOpen = storedIsOpen && !dismissedInMemory;

  const handleClose = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    window.setTimeout(() => {
      try {
        window.localStorage.setItem(WELCOME_STORAGE_KEY, "true");
      } catch {
        // Keep the welcome dismissed for this mounted page if storage is unavailable.
      }
      setDismissedInMemory(true);
      window.dispatchEvent(new Event("orvix-welcome-change"));
    }, 600);
  }, [isExiting]);

  // Lock background scroll when welcome screen is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen && !isExiting) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleClose, isOpen, isExiting]);

  if (!isOpen) return null;

  return (
    <div
      aria-label="Welcome to Orvix Studio"
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 z-99 flex items-center justify-center bg-[#060807] overflow-hidden transition-all duration-600 ease-out ${
        isExiting
          ? "opacity-0 scale-105 blur-sm pointer-events-none"
          : "opacity-100 scale-100 blur-0"
      }`}
    >
      {/* =========================================================================
          BACKGROUND LAYER: Floating, Drifting Green Wave Ribbons + Ambient Glow
          ========================================================================= */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
        {/* Dynamic Animated Glowing SVG Wave Lines (Follows the ribbon paths with flowing light) */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGlowGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00B8FF" stopOpacity="0" />
              <stop offset="30%" stopColor="#72D8FF" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#00B8FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#075BFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="waveGlowGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00B8FF" stopOpacity="0" />
              <stop offset="40%" stopColor="#B7E9FF" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#00B8FF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#075BFF" stopOpacity="0" />
            </linearGradient>
            <filter id="greenNeonBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left Ribbon Light Stream */}
          <path
            d="M -50 120 C 350 180, 260 620, -60 880"
            stroke="url(#waveGlowGrad1)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#greenNeonBlur)"
            className="animate-stroke-flow-1"
          />

          {/* Right Ribbon Light Stream */}
          <path
            d="M 1500 160 C 1180 320, 1260 680, 1500 860"
            stroke="url(#waveGlowGrad2)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#greenNeonBlur)"
            className="animate-stroke-flow-2"
          />

          {/* Bottom Arch Light Stream */}
          <path
            d="M -30 760 C 480 870, 960 840, 1480 690"
            stroke="url(#waveGlowGrad1)"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#greenNeonBlur)"
            className="animate-stroke-flow-1"
          />
        </svg>

        {/* Soft green ambient glow on the white background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,120,255,0.08)_0%,rgba(255,255,255,0)_65%)] pointer-events-none" />

        {/* Floating Glowing Neon Particles */}
        <div className="absolute top-[16%] left-[20%] w-1.5 h-1.5 rounded-full bg-[#00B8FF] blur-[1px] opacity-80 animate-ping" />
        <div className="absolute top-[30%] right-[24%] w-1 h-1 rounded-full bg-[#72D8FF] blur-[0.5px] opacity-90 animate-pulse" />
        <div className="absolute bottom-[26%] left-[28%] w-1.5 h-1.5 rounded-full bg-[#00B8FF] blur-[1px] opacity-70 animate-pulse" />
        <div className="absolute top-[68%] right-[16%] w-2 h-2 rounded-full bg-[#00B8FF] blur-[2px] opacity-80 animate-ping" />
        <div className="absolute top-[20%] right-[14%] w-1 h-1 rounded-full bg-[#00B8FF] blur-[1px] opacity-60" />
        <div className="absolute bottom-[18%] right-[32%] w-1.5 h-1.5 rounded-full bg-[#72D8FF] blur-[1px] opacity-75 animate-pulse" />
      </div>



      {/* =========================================================================
          MAIN CENTER CONTENT
          ========================================================================= */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-2xl mx-auto select-none">
        {/* Orvix Logo (Horizontal Emblem + Text) */}
        <div className="relative w-36 sm:w-44 md:w-52 h-12 sm:h-14 md:h-16 mb-4 sm:mb-6">
          <Image
            src="/images/logoo.png"
            alt="Orvix Logo"
            fill
            priority
            sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 208px"
            className="object-contain drop-shadow-[0_0_22px_rgba(0,120,255,0.4)]"
          />
        </div>

        {/* =======================================================================
            ANIMATED LIGHT GREEN DIVIDER LINES with "WELCOME TO"
            ======================================================================= */}
        <div className="relative flex items-center justify-center gap-3 sm:gap-5 w-full max-w-xs sm:max-w-md mb-3 sm:mb-4">
          {/* Left Animated Glowing Line */}
          <div className="relative h-[1.5px] sm:h-0.5 flex-1 overflow-hidden rounded-full bg-[#102338] shadow-[0_0_8px_rgba(0,120,255,0.35)]">
            {/* Glowing Base Green Line */}
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-[#00B8FF] to-[#075BFF]" />
            {/* Animated Light Shimmer Beam sweeping inwards */}
            <div className="absolute inset-0 w-2/3 bg-linear-to-r from-transparent via-white to-transparent animate-laser-right" />
          </div>

          {/* Center Text */}
          <span className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-[#D5D5D5] select-none shrink-0">
            WELCOME TO
          </span>

          {/* Right Animated Glowing Line */}
          <div className="relative h-[1.5px] sm:h-0.5 flex-1 overflow-hidden rounded-full bg-[#102338] shadow-[0_0_8px_rgba(0,120,255,0.35)]">
            {/* Glowing Base Green Line */}
            <div className="absolute inset-0 bg-linear-to-l from-transparent via-[#00B8FF] to-[#075BFF]" />
            {/* Animated Light Shimmer Beam sweeping inwards */}
            <div className="absolute inset-0 w-2/3 bg-linear-to-l from-transparent via-white to-transparent animate-laser-left" />
          </div>
        </div>

        {/* Large Main Heading: "Orvix Studio" */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-3 sm:mb-4">
          Orvix{" "}
          <span className="bg-linear-to-r from-[#00B8FF] via-[#168BFF] to-[#075BFF] bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,120,255,0.12)]">
            Studio
          </span>
        </h1>

        {/* Descriptive Subtitle */}
        <p className="max-w-xs sm:max-w-md md:max-w-lg text-xs sm:text-sm md:text-base text-[#D0D0D0] font-normal leading-relaxed mb-7 sm:mb-9">
          Innovative digital solutions to grow your business and bring your ideas to life.
        </p>

        {/* =======================================================================
            ANIMATED "EXPLORE →" BUTTON (Exact Image Match with Breathing Glow & Shimmer)
            ======================================================================= */}
        <div className="relative group inline-flex items-center justify-center">
          {/* Ambient Diffused Glowing Backdrop Aura */}
          <div className="absolute -inset-2.5 rounded-full bg-[#00B8FF]/10 blur-xl pointer-events-none group-hover:bg-[#00B8FF]/20 transition-all duration-300" />

          {/* Pill Button */}
          <button
            onClick={handleClose}
            className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-9 py-3 sm:px-12 sm:py-3.5 rounded-full bg-linear-to-r from-[#00B8FF] via-[#168BFF] to-[#075BFF] text-white font-extrabold text-sm sm:text-base tracking-wide hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.45),0_0_12px_rgba(0,120,255,0.2),0_0_24px_rgba(7,91,255,0.16)]"
          >
            {/* Sweeping Light Sheen / Glass Shimmer Reflection */}
            <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent pointer-events-none animate-button-shimmer" />

            {/* Label */}
            <span className="relative z-10 font-black">Explore</span>

            {/* Arrow with forward glide on hover */}
            <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </div>

        {/* Scroll / Mouse Pill Indicator with Down Chevron */}
        <div
          onClick={handleClose}
          className="mt-6 sm:mt-8 flex flex-col items-center justify-center cursor-pointer group opacity-85 hover:opacity-100 transition-opacity"
          aria-label="Scroll to enter"
        >
          <div className="w-5 h-8 sm:w-6 sm:h-9 rounded-full border border-[#00B8FF]/60 flex items-center justify-center shadow-[0_0_12px_rgba(0,120,255,0.3)] group-hover:border-[#00B8FF] group-hover:shadow-[0_0_20px_rgba(0,120,255,0.6)] transition-all">
            <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00B8FF] animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  );
}
