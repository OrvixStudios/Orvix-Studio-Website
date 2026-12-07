"use client";

import React, { useState } from "react";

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
      className="fixed bottom-6 right-6 z-50 pointer-events-none"
    >
      <div className="relative flex items-center justify-end">
        {/* Tooltip: Centered horizontally to the left of the circle button with directional arrow */}
        <div
          className={`absolute right-full mr-3.5 top-1/2 -translate-y-1/2 flex items-center transition-all duration-200 pointer-events-none ${
            showTooltip
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-2 pointer-events-none"
          }`}
        >
          <div className="relative px-3.5 py-2 rounded-xl bg-[#161616] border border-[#17644C] text-xs font-medium text-[#F8F8F8] whitespace-nowrap shadow-2xl backdrop-blur-md">
            <span className="text-[#06FBC0] font-semibold">WhatsApp:</span>{" "}
            {phoneNumber}

            {/* Little pointer arrow on the right pointing directly to the circle */}
            <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-[#161616] border-t border-r border-[#17644C] rotate-45"></div>
          </div>
        </div>

        {/* Floating Action Button (Only hovering this circle triggers the tooltip) */}
        <a
          href={`https://wa.me/${cleanNumber}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="pointer-events-auto relative flex items-center justify-center w-14 h-14 rounded-full bg-[#141414]/95 border-2 border-[#17644C] text-[#06FBC0] shadow-[0_0_16px_rgba(6,251,192,0.2)] hover:border-[#06FBC0] hover:bg-[#1A1A1A] hover:scale-110 hover:shadow-[0_0_24px_rgba(6,251,192,0.35)] backdrop-blur-md transition-all duration-300 group"
        >
          {/* Subtle Pulse */}
          <span className="absolute -inset-1 rounded-full border border-[#06FBC0]/30 animate-ping pointer-events-none"></span>

          {/* Official WhatsApp Vector */}
          <svg
            viewBox="0 0 32 32"
            className="w-7 h-7 fill-current relative z-10 transition-transform duration-200 group-hover:scale-105"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M16 2C8.268 2 2 8.268 2 16c0 2.723.774 5.268 2.112 7.426L2.052 30.08l6.837-2.016A13.914 13.914 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.568c-2.383 0-4.63-.687-6.54-1.875l-.468-.29-4.327 1.275 1.306-4.2-.305-.487A11.524 11.524 0 014.432 16c0-6.379 5.189-11.568 11.568-11.568S27.568 9.621 27.568 16 22.379 27.568 16 27.568zm6.347-8.665c-.348-.174-2.058-1.016-2.378-1.132-.32-.116-.552-.174-.785.174-.232.348-.9 1.132-1.103 1.364-.203.232-.406.261-.754.087-.348-.174-1.469-.541-2.798-1.727-1.034-.922-1.732-2.062-1.935-2.41-.203-.348-.022-.536.152-.709.157-.156.348-.406.522-.61.174-.203.232-.348.348-.58.116-.232.058-.435-.029-.61-.087-.174-.785-1.89-1.075-2.589-.283-.68-.57-.587-.785-.598-.203-.01-.435-.012-.667-.012s-.61.087-.928.435c-.32.348-1.22 1.194-1.22 2.912 0 1.718 1.25 3.379 1.424 3.611.174.232 2.459 3.755 5.957 5.267.832.36 1.482.576 1.988.737.836.265 1.596.228 2.197.138.67-.1 2.058-.841 2.348-1.653.29-.812.29-1.508.203-1.653-.087-.145-.319-.232-.667-.406z" />
          </svg>
        </a>
      </div>
    </aside>
  );
}
