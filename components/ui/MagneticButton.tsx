"use client";

import { useRef, useCallback } from "react";
import gsap from "gsap";
import { clsx } from "clsx";
import { useUIStore } from "@/lib/store";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;        // magnetic pull 0–1, default 0.4
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "ghost" | "outline";
  disabled?: boolean;
}

// ─── Magnetic CTA button — pulls toward cursor, snaps back on leave ───────────
// Implements the "Omotenashi" hospitality UX principle — the button reaches
// out to meet the user, making interaction feel effortless.

export function MagneticButton({
  children,
  className,
  strength = 0.4,
  onClick,
  href,
  variant = "primary",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const { setCursorVariant } = useUIStore();

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (disabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      gsap.to(ref.current, { x: dx, y: dy, duration: 0.3, ease: "power2.out" });
    },
    [strength, disabled]
  );

  const onMouseLeave = useCallback(() => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    setCursorVariant("default");
  }, [setCursorVariant]);

  const onMouseEnter = useCallback(() => {
    setCursorVariant("hover");
  }, [setCursorVariant]);

  const variants = {
    primary:
      "bg-ink text-linen border border-ink hover:bg-ink-70 px-8 py-4 font-sans text-body-sm tracking-[0.15em] uppercase",
    ghost:
      "bg-transparent text-ink border border-ink/20 hover:border-ink px-8 py-4 font-sans text-body-sm tracking-[0.15em] uppercase",
    outline:
      "bg-transparent text-linen border border-linen/30 hover:border-linen px-8 py-4 font-sans text-body-sm tracking-[0.15em] uppercase",
  };

  const Tag = href ? "a" : "button";

  return (
    <Tag
      ref={ref as React.RefObject<HTMLButtonElement> & React.RefObject<HTMLAnchorElement>}
      href={href}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseEnter={onMouseEnter}
      className={clsx(
        "relative inline-flex items-center justify-center gap-3",
        "transition-colors duration-300 ease-water",
        "gpu-layer will-change-transform",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
    >
      {children}
      {/* Subtle gold shimmer on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gold-shimmer bg-[length:200%_100%] opacity-0 transition-opacity duration-600 group-hover:opacity-100 animate-shimmer"
      />
    </Tag>
  );
}
