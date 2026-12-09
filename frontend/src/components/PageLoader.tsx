"use client";

import React, { useState, useEffect } from "react";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden={!loading}
      className={`fixed inset-0 z-100 flex items-center justify-center bg-[#070B12] transition-opacity duration-400 ease-out ${
        loading ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      <div className="relative flex flex-col items-center justify-center gap-4">
        <svg
          viewBox="0 0 64 64"
          className="h-14 w-14 animate-brand-pulse"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Orvix Studio Loading"
        >
          <circle cx="32" cy="32" r="18" stroke="#0175ED" strokeWidth="4.5" />
          <ellipse
            cx="32"
            cy="32"
            rx="27"
            ry="11"
            transform="rotate(-28 32 32)"
            stroke="#0175ED"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="68 28"
          />
        </svg>
      </div>
    </div>
  );
}
