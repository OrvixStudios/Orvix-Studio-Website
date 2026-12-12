"use client";

import React, { useState } from "react";
import { GlossyContactIcon } from "@/components/GlossyContactButton";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const phoneNumber = "+92 320 8334558";
  const cleanNumber = "923208334558";
  const message = encodeURIComponent(
    "Hello Orvix Studio, I am interested in discussing a project."
  );

  return (
    <aside
      aria-label="WhatsApp Quick Contact"
      className="fixed bottom-4 right-4 z-50 pointer-events-none sm:bottom-6 sm:right-6"
    >
      <div className="relative flex items-center justify-end">
        {/* Tooltip: Centered horizontally to the left of the circle button with directional arrow */}
        <div
          className={`pointer-events-none absolute right-full mr-3.5 top-1/2 hidden -translate-y-1/2 items-center transition-all duration-200 sm:flex ${
            showTooltip
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-2 pointer-events-none"
          }`}
        >
          <div className="relative px-3.5 py-2 rounded-xl bg-[#080E1A] border border-[#0175ED] text-xs font-medium text-white whitespace-nowrap shadow-2xl backdrop-blur-md">
            <span className="text-[#3898FF] font-semibold">WhatsApp:</span>{" "}
            {phoneNumber}

            {/* Little pointer arrow on the right pointing directly to the circle */}
            <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-[#080E1A] border-t border-r border-[#0175ED] rotate-45" />
          </div>
        </div>

        {/* Floating Glossy Orvix Blue WhatsApp Button */}
        <a
          href={`https://wa.me/${cleanNumber}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="pointer-events-auto relative flex items-center justify-center rounded-full shadow-[0_8px_24px_rgba(1,117,237,0.35)] hover:scale-110 hover:shadow-[0_12px_32px_rgba(1,117,237,0.5)] transition-all duration-300 group"
        >
          {/* Subtle Pulse */}
          <span className="absolute -inset-1 rounded-full border border-[#0175ED]/35 animate-ping pointer-events-none" />
          <GlossyContactIcon icon="whatsapp" size="lg" className="relative z-10" />
        </a>
      </div>
    </aside>
  );
}
