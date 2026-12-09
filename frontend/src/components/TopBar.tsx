import React from "react";
import { GlossyActionButton } from "@/components/GlossyContactButton";

export default function TopBar() {
  return (
    <div className="site-topbar w-full bg-[#060A13] border-b border-white/8 text-[11px] sm:text-xs text-slate-300 py-2 px-5 sm:px-6 lg:px-8 z-50 relative">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-y-1.5 gap-x-4">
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

          <span className="hidden sm:inline text-white/20" aria-hidden="true">/</span>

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
