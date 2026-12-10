"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Lenis smooth scroll driven by GSAP's ticker, so Lenis and ScrollTrigger share one
 * requestAnimationFrame loop (no jitter between smooth scroll and scroll animations).
 * Touch devices keep native scrolling (Lenis default: syncTouch off), which feels best on phones.
 * Reduced-motion users get instant wheel scrolling; anchors and scrollTo still work.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion() ?? false;

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false, // GSAP's ticker drives Lenis (see LenisGsapBridge)
        lerp: reduce ? 1 : 0.1,
        smoothWheel: !reduce,
        anchors: { offset: -88 }, // header height + breathing room
      }}
    >
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}

/** Must render inside <ReactLenis> so useLenis resolves the live instance. */
function LenisGsapBridge() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();
    return () => gsap.ticker.remove(update);
  }, [lenis]);

  return null;
}
