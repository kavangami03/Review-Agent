"use client";

import { useRef, type ComponentProps } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

type SmartHeaderProps = ComponentProps<"header"> & {
  /** Start hiding after this many pixels (default 120). */
  threshold?: number;
};

/**
 * Header that hides when scrolling down and returns when scrolling up, and sets
 * data-scrolled="true" once the page has moved (style it with Tailwind:
 * `data-[scrolled=true]:bg-canvas/85 data-[scrolled=true]:shadow-sm`).
 * References: wearebulletproof.com (SOTD 16 Nov 2026), avilus.com, 5lab.co, psychoactive.co.nz
 * (hide on scroll down); thewhoopsies.co.uk (shrinks 145→90px).
 *
 * 60fps: transform only, state changes only when the direction flips (no work per scroll frame).
 * Keyboard focus inside the header always shows it. Give it `sticky top-0` or `fixed` positioning.
 */
export function SmartHeader({ threshold = 120, className, children, ...props }: SmartHeaderProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    let hidden = false;
    let scrolled = false;
    const show = (v: boolean) => {
      if (hidden === !v) return;
      hidden = !v;
      gsap.to(el, { yPercent: v ? 0 : -110, duration: 0.6, ease: "expo.out", overwrite: true });
    };
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        if (y > 8 !== scrolled) {
          scrolled = y > 8;
          el.dataset.scrolled = String(scrolled);
        }
        if (el.contains(document.activeElement)) return show(true);
        show(!(self.direction === 1 && y > threshold));
      },
    });
    const onFocus = () => show(true);
    el.addEventListener("focusin", onFocus);
    return () => {
      st.kill();
      el.removeEventListener("focusin", onFocus);
    };
  });

  return (
    <header ref={ref} data-scrolled="false" className={className} {...props}>
      {children}
    </header>
  );
}
