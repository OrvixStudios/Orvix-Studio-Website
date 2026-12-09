import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

type AnimatedButtonSurface = "light" | "dark";
type AnimatedButtonVariant = "primary" | "secondary";
type AnimatedButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  children: React.ReactNode;
  surface?: AnimatedButtonSurface;
  variant?: AnimatedButtonVariant;
  size?: AnimatedButtonSize;
  fullWidth?: boolean;
  uppercase?: boolean;
  className?: string;
}

type LinkButtonProps = SharedProps & {
  href: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type NativeButtonProps = SharedProps & {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
};

export type AnimatedButtonProps = LinkButtonProps | NativeButtonProps;

const SIZE_CONFIG: Record<
  AnimatedButtonSize,
  {
    height: string;
    circleW: string;
    circleSize: string;
    textPad: string;
    textSize: string;
    iconSize: string;
  }
> = {
  sm: {
    height: "h-9",
    circleW: "w-9",
    circleSize: "h-9 w-9",
    textPad: "pl-1.5 pr-4",
    textSize: "text-xs sm:text-[13px]",
    iconSize: "h-3.5 w-3.5",
  },
  md: {
    height: "h-11",
    circleW: "w-11",
    circleSize: "h-11 w-11",
    textPad: "pl-2 pr-5.5",
    textSize: "text-sm",
    iconSize: "h-4 w-4",
  },
  lg: {
    height: "h-12",
    circleW: "w-12",
    circleSize: "h-12 w-12",
    textPad: "pl-2.5 pr-6",
    textSize: "text-sm",
    iconSize: "h-4 w-4",
  },
};

export default function AnimatedButton(props: AnimatedButtonProps) {
  const {
    children,
    surface = "light",
    variant = "primary",
    size = "md",
    fullWidth = false,
    uppercase = false,
    className = "",
  } = props;

  const cfg = SIZE_CONFIG[size];

  const trackBorder =
    fullWidth
      ? "border border-[#0175ED]/45 bg-[#0175ED]/10"
      : variant === "secondary"
        ? surface === "dark"
          ? "border border-white/20 bg-white/[0.04]"
          : "border border-(--border-strong) bg-(--surface-subtle)"
        : surface === "dark" && size === "sm"
          ? "border border-white/20 bg-white/[0.06]"
          : "border border-transparent";

  const pillFill =
    variant === "secondary"
      ? surface === "dark"
        ? "bg-white/16 group-hover:bg-[#0175ED]"
        : "bg-(--text-primary)"
      : "bg-[#0175ED] shadow-[0_8px_24px_rgba(1,117,237,0.3)]";

  const textColor =
    surface === "dark"
      ? "text-white"
      : "text-(--text-primary) group-hover:text-white group-focus-visible:text-white";

  const rootClasses = [
    "group relative inline-flex items-center rounded-full select-none cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0175ED]/30 transition-transform duration-200 active:scale-[0.98]",
    cfg.height,
    fullWidth ? "w-full justify-center" : "",
    trackBorder,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const innerContent = (
    <>
      {/* Expanding Circular Pill Backdrop */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 bottom-0 ${cfg.circleW} rounded-full ${pillFill} transition-[width,background-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full group-focus-visible:w-full motion-reduce:transition-none`}
      />

      {/* Left Icon Circle Slot: '>' morphs to '->' on hover */}
      <span
        aria-hidden="true"
        className={`${
          fullWidth ? "absolute left-0 top-0 bottom-0" : "relative"
        } z-10 flex ${cfg.circleSize} shrink-0 items-center justify-center text-white`}
      >
        <ChevronRight
          className={`${cfg.iconSize} transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-0 group-focus-visible:translate-x-1 group-focus-visible:opacity-0`}
        />
        <ArrowRight
          className={`absolute ${cfg.iconSize} -translate-x-1.5 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100`}
        />
      </span>

      {/* Button Label */}
      <span
        className={`relative z-10 font-semibold transition-colors duration-300 ${
          fullWidth ? "px-12" : cfg.textPad
        } ${cfg.textSize} ${
          uppercase ? "tracking-[0.12em] uppercase text-xs sm:text-[13px]" : "tracking-[0.01em]"
        } ${textColor}`}
      >
        {children}
      </span>
    </>
  );

  if (typeof props.href === "string") {
    return (
      <Link href={props.href} onClick={props.onClick} className={rootClasses}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={`${rootClasses} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {innerContent}
    </button>
  );
}
