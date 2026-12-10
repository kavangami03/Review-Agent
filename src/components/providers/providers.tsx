"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";
import { SmoothScroll } from "./smooth-scroll";

/**
 * App-wide client providers. Keep this list short: everything here ships on every page.
 * - MotionConfig reducedMotion="user": Motion respects the OS reduced-motion setting.
 * - LazyMotion + domAnimation (strict): ~15 KiB instead of the full Motion bundle; use `m.*`.
 * - SmoothScroll: Lenis + GSAP ticker.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <SmoothScroll>{children}</SmoothScroll>
      </LazyMotion>
    </MotionConfig>
  );
}
