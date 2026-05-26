"use client";

import * as React from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";
type Size = "md" | "lg";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-teal-400 text-navy-900 shadow-glow hover:bg-teal-300",
  ghost:
    "bg-white/5 text-white border border-white/10 backdrop-blur hover:bg-white/10",
  outline:
    "border border-white/30 text-white hover:bg-white hover:text-navy-900",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export default function MagneticButton({
  children, className, variant = "primary", size = "md", href, ...rest
}: Props) {
  const ref = useMagnetic<HTMLButtonElement>(0.25);
  const innerRef = useMagnetic<HTMLSpanElement>(0.4);

  const cls = cn(
    "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors duration-300 will-change-transform",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <span ref={innerRef} className="relative z-10 inline-flex items-center gap-2 will-change-transform">
      {children}
    </span>
  );

  if (href) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} className={cls} {...rest}>
      {content}
    </button>
  );
}
