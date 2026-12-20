"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./home.module.css";

export function HomeHeroArt({ altarAlt }: { altarAlt: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const goldRef = useRef<HTMLSpanElement>(null);
  const altarRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const gold = goldRef.current;
    const altar = altarRef.current;
    if (!stage || !gold || !altar) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          start: 0,
          end: () => stage.clientHeight * 0.65,
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
        .to(gold, { y: () => stage.clientHeight * 0.14 }, 0)
        .to(altar, { scale: 1.06 }, 0);
    });

    return () => motion.revert();
  }, []);

  return (
    <div className={styles.heroArt} ref={stageRef}>
      <Image
        className={styles.heroRoom}
        src="/images/home/layout-room.webp"
        alt=""
        fill
        priority
        unoptimized
      />
      <span ref={goldRef} className={styles.heroGold} lang="vi" aria-hidden="true">Cội Nguồn</span>
      <Image
        ref={altarRef}
        className={styles.heroAltar}
        src="/images/home/layout-altar.webp"
        alt={altarAlt}
        fill
        priority
        unoptimized
      />
    </div>
  );
}
