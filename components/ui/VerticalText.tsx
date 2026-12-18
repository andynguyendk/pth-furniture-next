"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx } from "clsx";

gsap.registerPlugin(ScrollTrigger);

interface VerticalTextProps {
  text: string;
  chars?: string;          // Optional Kanji/Chữ Nôm characters
  className?: string;
  side?: "left" | "right";
  animate?: boolean;
}

// ─── Tategaki (竪書き) — vertical writing for section identity ────────────────
// Used for section markers and decorative page numbers.
// Kanji/CJK characters render upright naturally in vertical-rl mode.

export function VerticalText({
  text,
  chars,
  className,
  side = "right",
  animate = true,
}: VerticalTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animate || !ref.current) return;

    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [animate]);

  return (
    <div
      ref={ref}
      className={clsx(
        "tategaki select-none",
        side === "right" ? "text-right" : "text-left",
        className
      )}
    >
      {/* Latin text — rotated in vertical mode */}
      <span className="font-sans text-caption tracking-[0.2em] text-ash-light uppercase opacity-60">
        {text}
      </span>

      {/* CJK decoration — renders upright naturally */}
      {chars && (
        <span className="tategaki-upright font-serif text-[0.65rem] text-gold opacity-40 mt-4 block">
          {chars}
        </span>
      )}
    </div>
  );
}

// ─── Section number in Kanji style ───────────────────────────────────────────
const KANJI_NUMBERS = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];

export function SectionNumber({ n, className }: { n: number; className?: string }) {
  return (
    <div className={clsx("tategaki-upright font-serif text-gold/30 text-xs select-none", className)}>
      {KANJI_NUMBERS[(n - 1) % 10] ?? String(n).padStart(2, "0")}
    </div>
  );
}
