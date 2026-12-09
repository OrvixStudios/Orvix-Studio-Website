import React, { useId } from "react";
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
          d="M24 11.5C18.89 11.5 14.75 15.64 14.75 20.75C14.75 27.6 24 36.75 24 36.75C24 36.75 33.25 27.6 33.25 20.75C33.25 15.64 29.11 11.5 24 11.5ZM24 24.35C22.01 24.35 20.4 22.74 20.4 20.75C20.4 18.76 22.01 17.15 24 17.15C25.99 17.15 27.6 18.76 27.6 20.75C27.6 22.74 25.99 24.35 24 24.35Z"
          fill="#FFFFFF"
        />
      );

    case "phone":
      return (
        <path
          d="M17.3 13.8C17.95 13.15 18.98 13.25 19.52 14.02L21.72 17.1C22.22 17.8 22.1 18.76 21.46 19.34L20.02 20.66C21.18 22.98 23.02 24.82 25.34 25.98L26.66 24.54C27.24 23.9 28.2 23.78 28.9 24.28L31.98 26.48C32.75 27.02 32.85 28.05 32.2 28.7L30.48 30.42C29.42 31.48 27.84 31.86 26.4 31.42C21.18 29.82 16.18 24.82 14.58 19.6C14.14 18.16 14.52 16.58 15.58 15.52L17.3 13.8Z"
          fill="#FFFFFF"
        />
      );

    case "whatsapp":
      return (
        <g>
          <path
            d="M24 12.25C17.51 12.25 12.25 17.51 12.25 24C12.25 26.27 12.9 28.39 14.02 30.18L12.63 35.37L17.95 34.01C19.72 35.09 21.79 35.75 24 35.75C30.49 35.75 35.75 30.49 35.75 24C35.75 17.51 30.49 12.25 24 12.25Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M20.52 19.12C20.25 18.52 19.97 18.51 19.7 18.5H19.01C18.75 18.5 18.33 18.6 17.98 18.98C17.63 19.36 16.65 20.27 16.65 22.11C16.65 23.95 18.01 25.73 18.2 25.98C18.39 26.23 20.82 30.17 24.69 31.68C27.9 32.94 28.56 32.69 29.26 32.62C29.96 32.56 31.5 31.71 31.82 30.82C32.14 29.93 32.14 29.17 32.04 29.01C31.94 28.85 31.68 28.75 31.3 28.56C30.92 28.37 29.07 27.45 28.72 27.32C28.37 27.19 28.12 27.13 27.87 27.51C27.62 27.89 26.88 28.75 26.66 29C26.44 29.25 26.22 29.28 25.84 29.09C25.46 28.9 24.25 28.51 22.81 27.23C21.69 26.23 20.94 25.01 20.71 24.63C20.49 24.25 20.69 24.04 20.88 23.85C21.05 23.68 21.26 23.41 21.45 23.19C21.64 22.97 21.7 22.81 21.83 22.56C21.96 22.31 21.89 22.09 21.8 21.9C21.7 21.71 20.95 19.81 20.52 19.12Z"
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
            rx="2.4"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            fill="none"
          />
          <path
            d="M13.5 17.5L22.85 24.35C23.54 24.85 24.46 24.85 25.15 24.35L34.5 17.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.5 30.8L19.5 25.4M34.5 30.8L28.5 25.4"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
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
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 12.2L12.5 22.1H15.8V33.8H21.2V26.8H26.8V33.8H32.2V22.1H35.5L31.4 18.55V14.2H28.1V15.7L24 12.2Z"
          fill="#FFFFFF"
        />
      );

    case "at":
      return (
        <g stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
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

      {/* Top-Left Glossy Crescent Sheen (Inspired by Reference Icons) */}
      <path
        d="M5.5 24.5C5.5 13.4 14.3 4.8 25.4 5.2C18.8 7.6 12.2 13.8 10.2 22.8C9.5 26 9.9 29.2 11 31.8C7.6 29.8 5.5 27.3 5.5 24.5Z"
        fill="#FFFFFF"
        fillOpacity="0.26"
      />
      <path
        d="M12.5 10.5C15.8 7.5 20.1 5.9 24.6 5.9C27.5 5.9 30.2 6.6 32.5 7.8C27.6 7.4 22.2 8.7 17.3 11.4C15.5 12.4 13.8 11.7 12.5 10.5Z"
        fill="#FFFFFF"
        fillOpacity="0.14"
      />

      {/* Crisp White Center Glyph */}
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
    if (isExternal || href.startsWith("mailto:") || href.startsWith("tel:")) {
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
