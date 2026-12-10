"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Slow "lava lamp" colour blobs drifting behind a hero or CTA: alive but calm.
 * Reference: productionportugal.com ("lava-lamp" blobs float continuously behind the content).
 *
 * 60fps: gradient layers (no filter blur) promoted to the GPU; only transforms animate. Paused off-screen.
 */
export function AmbientBlobs({
  colors = [
    "var(--color-brand-300, #93c5fd)",
    "var(--color-brand-500, #3b82f6)",
    "var(--color-accent-300, #f9a8d4)",
  ],
  className = "",
}: {
  colors?: string[];
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      // Phones / touch: keep the colour, skip the motion (big moving gradient layers cost frames on slow CPUs).
      if (
        !el ||
        window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 991px), (hover: none)")
          .matches
      )
        return;
      const blobs = gsap.utils.toArray<HTMLElement>("[data-blob]", el);
      const tweens = blobs.map((b, i) =>
        gsap.to(b, {
          x: () => gsap.utils.random(-18, 18) + "vw",
          y: () => gsap.utils.random(-14, 14) + "vh",
          scale: () => gsap.utils.random(0.8, 1.3),
          duration: gsap.utils.random(7, 11),
          ease: "sine.inOut",
          repeat: -1,
          repeatRefresh: true,
          yoyo: true,
          delay: i * 0.6,
        }),
      );
      gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: (s) => tweens.forEach((t) => (s.isActive ? t.resume() : t.pause())),
        },
      });
    },
    { scope: root },
  );
  return (
    <div
      ref={root}
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {colors.map((c, i) => (
        // Soft edge comes from a radial gradient, NOT filter: blur(). A blurred element that moves or
        // scales is re-rasterised every frame (FPS test: 120 ms frames). A gradient layer is painted once
        // and only moved by the GPU.
        <div
          key={i}
          data-blob
          className="absolute size-[clamp(20rem,52vw,46rem)] rounded-full opacity-70 will-change-transform"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${c} 0%, transparent 68%)`,
            left: `${10 + i * 28}%`,
            top: `${12 + (i % 2) * 30}%`,
          }}
        />
      ))}
    </div>
  );
}
