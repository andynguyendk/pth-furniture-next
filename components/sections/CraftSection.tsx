"use client";

import { useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { VerticalText, SectionNumber } from "@/components/ui/VerticalText";

gsap.registerPlugin(ScrollTrigger, SplitText);

function StatBlock({ value, label }: { value: string; label: string }) {
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!valueRef.current) return;
    gsap.from(valueRef.current, {
      textContent: "0",
      duration: 1.5,
      ease: "power2.out",
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: valueRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  }, []);

  return (
    <div className="flex flex-col gap-2">
      <span ref={valueRef} className="font-serif text-display-lg text-ink leading-none">
        {value}
      </span>
      <span className="font-sans text-caption tracking-[0.2em] text-ash uppercase">{label}</span>
    </div>
  );
}

// ─── Craft / Artisanship Section ──────────────────────────────────────────────
// Full-bleed video of artisans carving wood (đục mộc), polishing.
// Text overlay with Ma (negative space) — generous breathing room.
// Stats animate as odometer counters on scroll.

export function CraftSection() {
  const t = useTranslations("craft");
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Video container parallax
      gsap.to(videoContainerRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Text reveal — line by line (áo dài curve clip-path)
      if (textRef.current) {
        const split = new SplitText(textRef.current.querySelector("h2"), {
          type: "lines",
        });
        gsap.from(split.lines, {
          clipPath: "ellipse(0% 100% at 50% 100%)",
          y: 30,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 75%",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craft-section"
      className="relative min-h-screen bg-ink overflow-hidden"
      aria-labelledby="craft-heading"
    >
      {/* ── Full-bleed video background ─────────────────────────── */}
      <div
        ref={videoContainerRef}
        className="absolute inset-0 scale-110 z-canvas"
      >
        <video
          className="h-full w-full object-cover opacity-30"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        >
          <source src="/videos/craft-artisan.mp4" type="video/mp4" />
          <source src="/videos/craft-artisan.webm" type="video/webm" />
        </video>
        {/* Latticework overlay — lưới gỗ structure */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-luoi-go-dark opacity-40"
        />
        {/* Ink wash gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      </div>

      {/* ── Content ─────────────────────────────────────────────── */}
      <div className="relative z-content min-h-screen flex items-center">
        <div className="w-full px-6 md:px-16 lg:px-24 py-32">
          <div className="grid lg:grid-cols-golden gap-16 lg:gap-24 items-center">

            {/* Left: Text block */}
            <div ref={textRef} className="space-y-10">
              <div className="flex items-center gap-4">
                <SectionNumber n={2} className="text-gold/40" />
                <span className="font-sans text-caption tracking-[0.3em] text-jade uppercase">
                  {t("eyebrow")}
                </span>
              </div>

              <h2
                id="craft-heading"
                className="font-serif text-display-xl text-linen leading-[0.92]"
              >
                {t("headline")}
              </h2>

              {/* Gold rule */}
              <div className="h-px w-16 bg-gold" />

              <p className="font-sans text-body-lg text-linen/70 max-w-lg leading-relaxed">
                {t("body")}
              </p>

              {/* Stats — odometer style */}
              <div className="grid grid-cols-3 gap-8 pt-4 border-t border-linen/10">
                <StatBlock value={t("stat1Value")} label={t("stat1Label")} />
                <StatBlock value={t("stat2Value")} label={t("stat2Label")} />
                <StatBlock value={t("stat3Value")} label={t("stat3Label")} />
              </div>
            </div>

            {/* Right: Video caption (Ma — empty space breathes) */}
            <div className="hidden lg:flex flex-col items-end justify-end h-full">
              <div className="flex items-end gap-6">
                <p className="font-sans text-caption text-linen/40 tracking-[0.15em] max-w-[12rem] text-right">
                  {t("videoCaption")}
                </p>
                <VerticalText
                  text="Craftsmanship"
                  chars={t("charsDecoration")}
                  className="text-linen/20"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Section divider — mây và sóng wave curve ────────────── */}
      <div className="absolute bottom-0 left-0 right-0 z-content" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 80C240 20 480 0 720 40C960 80 1200 60 1440 20V80H0Z"
            fill="#FAFAF9"
          />
        </svg>
      </div>
    </section>
  );
}
