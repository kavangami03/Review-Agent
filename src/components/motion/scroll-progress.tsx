"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Thin reading-progress bar (top of the viewport or inside the header).
 * 60fps: a single scaleX transform scrubbed by ScrollTrigger.
 */
export function ScrollProgress({
  className = "fixed inset-x-0 top-0 z-[70] h-[3px]",
  color = "var(--color-primary, #2563eb)",
}: {
  className?: string;
  color?: string;
}) {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
    );
  });
  return (
    <div aria-hidden className={className}>
      <div ref={bar} className="h-full origin-left" style={{ background: color }} />
    </div>
  );
}
