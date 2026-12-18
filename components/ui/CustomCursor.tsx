"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useUIStore } from "@/lib/store";

// ─── Magnetic custom cursor ───────────────────────────────────────────────────
// Replaces default cursor with a refined circle that reacts to hover states.
// Hides on touch devices.

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const { cursorVariant } = useUIStore();
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return; // touch device

    const dot = dotRef.current!;
    const ring = ringRef.current!;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1, ease: "power3.out" });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.35, ease: "power3.out" });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Cursor variant transitions
  useEffect(() => {
    const ring = ringRef.current!;
    const variants: Record<string, gsap.TweenVars> = {
      default: { scale: 1, opacity: 0.6, backgroundColor: "transparent", borderColor: "rgba(201,169,110,0.6)" },
      hover:   { scale: 2.2, opacity: 1, backgroundColor: "rgba(201,169,110,0.08)", borderColor: "rgba(201,169,110,0.9)" },
      drag:    { scale: 1.5, opacity: 1, backgroundColor: "rgba(74,124,111,0.1)", borderColor: "rgba(74,124,111,0.8)" },
      ar:      { scale: 2.8, opacity: 1, backgroundColor: "rgba(74,124,111,0.15)", borderColor: "rgba(74,124,111,1)" },
    };
    gsap.to(ring, { ...variants[cursorVariant], duration: 0.3, ease: "power2.out" });
  }, [cursorVariant]);

  return (
    <>
      {/* Dot — snappy */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-cursor h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold gpu-layer"
        style={{ willChange: "transform" }}
      />
      {/* Ring — laggy follow */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-cursor h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border gpu-layer"
        style={{ willChange: "transform", borderColor: "rgba(201,169,110,0.6)" }}
      />
    </>
  );
}
