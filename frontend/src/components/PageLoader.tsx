"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden={!loading}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#0F0F0F] transition-opacity duration-600 ease-out ${
        loading ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <div className="relative flex items-center justify-center">
        {/* Ambient Glowing Green Energy Ripple behind Favicon */}
        <div className="absolute w-24 h-24 rounded-full bg-[#5DD62C]/20 blur-xl animate-pulse pointer-events-none" />

        {/* Upright Favicon (No Rotation) with Smooth Breathing Glow Pulse */}
        <Image
          src="/images/icon.png"
          alt="Orvix Emblem Loading"
          width={72}
          height={72}
          priority
          className="object-contain relative z-10 animate-favicon-pulse select-none"
          style={{
            width: "72px",
            height: "72px",
          }}
        />
      </div>
    </div>
  );
}
