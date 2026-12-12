"use client";

import React, { useEffect, useState } from "react";

export default function PageLoader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, 100);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 280);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden={phase !== "visible"}
      className={`fixed inset-0 z-100 flex items-center justify-center bg-[#04070D] transition-opacity duration-300 ease-out ${
        phase === "visible" ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Static radial glow (no CSS blur filter or heavy animations) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-52 w-52 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(1, 117, 237, 0.24) 0%, rgba(1, 117, 237, 0.06) 45%, transparent 72%)",
        }}
      />

      <div className="relative flex items-center justify-center animate-brand-pulse">
        <svg
          viewBox="0 0 96 96"
          className="h-16 w-16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Orvix Studio Loading"
        >
          <defs>
            <linearGradient
              id="orvix-loader-ring"
              x1="18"
              y1="18"
              x2="78"
              y2="78"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3898FF" />
              <stop offset="50%" stopColor="#0175ED" />
              <stop offset="100%" stopColor="#004C9E" />
            </linearGradient>

            <linearGradient
              id="orvix-loader-blade"
              x1="12"
              y1="20"
              x2="84"
              y2="78"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>

          {/* Central Orvix Blue Ring */}
          <circle cx="48" cy="48" r="19" stroke="url(#orvix-loader-ring)" strokeWidth="7.5" />

          {/* Three Silver-White Orbital Crescent Blades */}
          <path
            d="M 28.5 58.5 C 12 58 10 43.5 29 38 C 39.5 35 50 35.8 57.5 37.5 C 48.5 38.2 37.5 40 27.5 44.5 C 18.5 48.5 18.5 55 28.5 58.5 Z"
            fill="url(#orvix-loader-blade)"
          />
          <path
            d="M 57 23 C 75.5 17.5 85.5 26 78.5 39 C 72.5 49.5 60.5 53 49 54.5 C 59.5 48.5 68.5 41.5 73.5 33 C 77.5 26 69.5 22 57 23 Z"
            fill="url(#orvix-loader-blade)"
          />
          <path
            d="M 44.5 52.5 C 50.5 67 61 78.5 69.5 75.5 C 75.5 73.5 75.5 66 72 59.5 C 72.5 66.5 69.5 70.5 64.5 70 C 58 69.2 51 60.5 44.5 52.5 Z"
            fill="url(#orvix-loader-blade)"
          />
        </svg>
      </div>
    </div>
  );
}
