"use client";

import React, { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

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
    }, 380);
  }, [isExiting]);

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
      className={`fixed inset-0 z-99 flex items-center justify-center bg-[#060A13] overflow-hidden transition-all duration-400 ease-out ${
        isExiting
          ? "opacity-0 scale-[1.02] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Subtle architectural grid & single atmospheric horizon glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-112 w-112 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0175ED]/14 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-xl mx-auto">
        <div className="relative w-40 sm:w-48 h-12 sm:h-14 mb-6">
          <Image
            src="/images/logoo.png"
            alt="Orvix Studio"
            fill
            priority
            sizes="(max-width: 640px) 160px, 192px"
            className="object-contain"
          />
        </div>

        <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#0175ED] mb-3">
          SECP-Registered Software House · Peshawar
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Orvix Studio
        </h1>

        <p className="max-w-md text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
          Engineering web platforms, mobile apps, custom ERP systems, and growth infrastructure for modern businesses.
        </p>

        <button
          type="button"
          onClick={handleClose}
          className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#0175ED] text-white font-semibold text-sm sm:text-base tracking-wide shadow-[0_12px_32px_rgba(1,117,237,0.35)] hover:brightness-110 active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          <span>Explore Studio</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
