"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type GlossyIconType =
  | "phone"
  | "whatsapp"
  | "location"
  | "email"
  | "globe"
  | "at"
  | "home";

export type GlossyIconSize = "xs" | "sm" | "md" | "lg";

const ICON_SIZE_CLASSES: Record<GlossyIconSize, string> = {
  xs: "h-4.5 w-4.5",
  sm: "h-7 w-7",
  md: "h-10 w-10",
  lg: "h-14 w-14",
};

function GlossyGlyph({ type }: { type: GlossyIconType }) {
  switch (type) {
    case "location":
      return (
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 12C19.17 12 15.25 15.92 15.25 20.75C15.25 27.28 24 36 24 36C24 36 32.75 27.28 32.75 20.75C32.75 15.92 28.83 12 24 12ZM24 24.15C22.12 24.15 20.6 22.63 20.6 20.75C20.6 18.87 22.12 17.35 24 17.35C25.88 17.35 27.4 18.87 27.4 20.75C27.4 22.63 25.88 24.15 24 24.15Z"
          fill="#FFFFFF"
        />
      );

    case "phone":
      return (
        <g transform="translate(0.6, 1.5)">
          <path
            d="M17.3 13.8C17.95 13.15 18.98 13.25 19.52 14.02L21.72 17.1C22.22 17.8 22.1 18.76 21.46 19.34L20.02 20.66C21.18 22.98 23.02 24.82 25.34 25.98L26.66 24.54C27.24 23.9 28.2 23.78 28.9 24.28L31.98 26.48C32.75 27.02 32.85 28.05 32.2 28.7L30.48 30.42C29.42 31.48 27.84 31.86 26.4 31.42C21.18 29.82 16.18 24.82 14.58 19.6C14.14 18.16 14.52 16.58 15.58 15.52L17.3 13.8Z"
            fill="#FFFFFF"
          />
        </g>
      );

    case "whatsapp":
      return (
        <g transform="translate(24, 24) scale(0.86) translate(-16, -16)">
          <path
            d="M16 2C8.268 2 2 8.268 2 16c0 2.723.774 5.268 2.112 7.426L2.052 30.08l6.837-2.016A13.914 13.914 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.568c-2.383 0-4.63-.687-6.54-1.875l-.468-.29-4.327 1.275 1.306-4.2-.305-.487A11.524 11.524 0 014.432 16c0-6.379 5.189-11.568 11.568-11.568S27.568 9.621 27.568 16 22.379 27.568 16 27.568zm6.347-8.665c-.348-.174-2.058-1.016-2.378-1.132-.32-.116-.552-.174-.785.174-.232.348-.9 1.132-1.103 1.364-.203.232-.406.261-.754.087-.348-.174-1.469-.541-2.798-1.727-1.034-.922-1.732-2.062-1.935-2.41-.203-.348-.022-.536.152-.709.157-.156.348-.406.522-.61.174-.203.232-.348.348-.58.116-.232.058-.435-.029-.61-.087-.174-.785-1.89-1.075-2.589-.283-.68-.57-.587-.785-.598-.203-.01-.435-.012-.667-.012s-.61.087-.928.435c-.32.348-1.22 1.194-1.22 2.912 0 1.718 1.25 3.379 1.424 3.611.174.232 2.459 3.755 5.957 5.267.832.36 1.482.576 1.988.737.836.265 1.596.228 2.197.138.67-.1 2.058-.841 2.348-1.653.29-.812.29-1.508.203-1.653-.087-.145-.319-.232-.667-.406z"
            fill="#FFFFFF"
          />
        </g>
      );

    case "email":
      return (
        <g>
          <rect
            x="12.5"
            y="16"
            width="23"
            height="16"
            rx="2.2"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            fill="none"
          />
          <path
            d="M13.3 17.3L22.85 24.4C23.54 24.9 24.46 24.9 25.15 24.4L34.7 17.3"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case "globe":
      return (
        <g stroke="#FFFFFF" strokeWidth="1.9" fill="none">
          <circle cx="24" cy="24" r="10.5" />
          <ellipse cx="24" cy="24" rx="4.8" ry="10.5" />
          <path d="M13.8 24H34.2" />
          <path d="M15.4 18.8C17.8 20.1 20.8 20.8 24 20.8C27.2 20.8 30.2 20.1 32.6 18.8" />
          <path d="M15.4 29.2C17.8 27.9 20.8 27.2 24 27.2C27.2 27.2 30.2 27.9 32.6 29.2" />
        </g>
      );

    case "home":
      return (
        <g transform="translate(0, 0.8)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 12.2L12.5 22.1H15.8V33.8H21.2V26.8H26.8V33.8H32.2V22.1H35.5L31.4 18.55V14.2H28.1V15.7L24 12.2Z"
            fill="#FFFFFF"
          />
        </g>
      );

    case "at":
      return (
        <g
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <circle cx="24" cy="24" r="4.3" />
          <path d="M28.3 20.2V25.5C28.3 27.4 29.7 28.4 31.3 28.1C33.6 27.6 34.8 24.9 34.2 21.8C33.3 17 29.2 13.7 24.2 13.7C18.4 13.7 13.7 18.4 13.7 24.2C13.7 30 18.4 34.5 24.2 34.5C26.7 34.5 28.8 33.8 30.4 32.7" />
        </g>
      );
  }
}

export function GlossyContactIcon({
  icon,
  size = "md",
  className = "",
}: {
  icon: GlossyIconType;
  size?: GlossyIconSize;
  className?: string;
}) {
  const uid = useId();
  const gradId = `orvix-glossy-bg-${icon}-${uid}`;
  const clipId = `orvix-glossy-clip-${icon}-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      className={`${ICON_SIZE_CLASSES[size]} shrink-0 drop-shadow-[0_4px_12px_rgba(1,117,237,0.34)] ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2692FF" />
          <stop offset="48%" stopColor="#0175ED" />
          <stop offset="100%" stopColor="#00449E" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="24" cy="24" r="22" />
        </clipPath>
      </defs>

      {/* Deep Orvix Blue Medallion Base */}
      <circle
        cx="24"
        cy="24"
        r="22"
        fill={`url(#${gradId})`}
        stroke="#60A5FA"
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* Clipped Top-Left Glossy Crescent Sheen hugging the circle rim cleanly */}
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M 1 25 C 1 11.5 11.5 1 25 1 C 29 1 32.5 2 35.5 3.6 C 24 4.2 12.2 12.5 8.2 23.5 C 6.8 27.4 6.6 31.6 7.8 35.2 C 3.5 32.6 1 29.1 1 25 Z"
          fill="#FFFFFF"
          fillOpacity="0.24"
        />
      </g>

      {/* Crisp Centered White Glyph */}
      <GlossyGlyph type={icon} />
    </svg>
  );
}

interface GlossyActionButtonProps {
  icon: GlossyIconType;
  label: string;
  detail?: string;
  href?: string;
  onClick?: () => void;
  variant?: "card" | "inline";
  size?: GlossyIconSize;
  showArrow?: boolean;
  external?: boolean;
  className?: string;
}

export function GlossyActionButton({
  icon,
  label,
  detail,
  href,
  onClick,
  variant = "card",
  size,
  showArrow = false,
  external,
  className = "",
}: GlossyActionButtonProps) {
  const [copied, setCopied] = useState(false);
  const resolvedSize: GlossyIconSize = size ?? (variant === "inline" ? "xs" : "md");
  const isExternal =
    external ?? (href ? href.startsWith("https:") || href.startsWith("http:") : false);

  const cardClasses =
    "group flex items-center gap-3.5 rounded-2xl border border-(--border-subtle) bg-(--surface-card) p-4 shadow-(--shadow-card) transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0175ED]/60 hover:shadow-(--shadow-card-hover)";

  const inlineClasses =
    "group inline-flex items-center gap-1.5 transition-colors duration-200 cursor-pointer";

  const content =
    variant === "inline" ? (
      <>
        <GlossyContactIcon
          icon={icon}
          size={resolvedSize}
          className="transition-transform duration-200 group-hover:scale-110"
        />
        <span>{label}</span>
      </>
    ) : (
      <>
        <GlossyContactIcon
          icon={icon}
          size={resolvedSize}
          className="transition-transform duration-200 group-hover:scale-105"
        />
        <span className="min-w-0">
          <span className="block text-xs font-bold text-(--text-primary) sm:text-sm">
            {label}
          </span>
          {detail && (
            <span className="mt-0.5 block truncate text-xs text-(--text-muted) transition-colors group-hover:text-(--brand-accent-text) sm:text-[13px]">
              {detail}
            </span>
          )}
        </span>
        {showArrow && (
          <ArrowRight
            className="ml-auto h-4 w-4 shrink-0 text-(--text-muted) transition group-hover:translate-x-1 group-hover:text-(--brand-accent-text)"
            aria-hidden="true"
          />
        )}
      </>
    );

  const classes = `${variant === "inline" ? inlineClasses : cardClasses} ${className}`.trim();

  if (href) {
    if (href.startsWith("mailto:")) {
      const emailAddress = href.replace(/^mailto:/i, "").split("?")[0];
      const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`;

      return (
        <a
          href={gmailComposeUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={`Email ${emailAddress}`}
          onClick={() => {
            try {
              navigator.clipboard?.writeText(emailAddress);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1800);
            } catch {
              // Ignore clipboard errors in restricted contexts
            }
          }}
          className={classes}
        >
          {content}
          {copied && (
            <span className="ml-1 rounded-full bg-[#0175ED]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#60A5FA]">
              Copied
            </span>
          )}
        </a>
      );
    }

    if (isExternal || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
