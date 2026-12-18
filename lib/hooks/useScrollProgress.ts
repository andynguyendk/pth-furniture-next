"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface ScrollState {
  progress: number;       // 0–1 overall page scroll
  velocity: number;       // px/frame — for marquee speed
  direction: "up" | "down";
  y: number;              // raw scrollY
  isAtTop: boolean;
  isAtBottom: boolean;
}

export function useScrollProgress(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    velocity: 0,
    direction: "down",
    y: 0,
    isAtTop: true,
    isAtBottom: false,
  });

  const lastY = useRef(0);
  const lastTime = useRef(Date.now());
  const rafId = useRef<number>();

  const update = useCallback(() => {
    const y = window.scrollY;
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const now = Date.now();
    const dt = now - lastTime.current;

    const velocity = dt > 0 ? (y - lastY.current) / dt : 0;

    setState({
      progress: maxY > 0 ? y / maxY : 0,
      velocity,
      direction: y >= lastY.current ? "down" : "up",
      y,
      isAtTop: y <= 10,
      isAtBottom: y >= maxY - 10,
    });

    lastY.current = y;
    lastTime.current = now;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [update]);

  return state;
}

// ─── Section-level progress (0–1 within a specific element) ──────────────────
export function useSectionProgress(ref: React.RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.max(0, Math.min(1, 1 - rect.bottom / (vh + rect.height)));
        setProgress(p);
      },
      { threshold: Array.from({ length: 101 }, (_, i) => i / 100) }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return progress;
}
