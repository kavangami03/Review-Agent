"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

const SECTIONS = "main section, footer";

/**
 * Keeps off-screen sections cheap. Mount once in the layout.
 *
 * 1. Pauses the CSS animations inside a section while it is off screen (pings, bobs, sweeps,
 *    carets, slow spins, the footer logo wave). Uses the Web Animations API instead of a CSS class:
 *    toggling a class on a section restyles every element inside it (150 ms+ on a phone). Only
 *    animations paused here are resumed, so components that pause their own loops keep control.
 * 2. Lets the browser skip painting sections far from the viewport (`content-visibility: auto`):
 *    the page is ~6,600 elements, and repainting all of it as one layer was the main phone cost.
 *    Each section's real height is measured first and used as its placeholder size, so the page
 *    height, anchor links and ScrollTrigger positions never change. Re-measured after a resize.
 */
export function PauseOffscreen() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(SECTIONS)];

    // 1 · pause CSS animations off screen
    const held = new WeakMap<Element, Animation[]>();
    const io =
      "getAnimations" in Element.prototype
        ? new IntersectionObserver(
            (entries) => {
              for (const { target, isIntersecting } of entries) {
                if (isIntersecting) {
                  held.get(target)?.forEach((a) => a.playState === "paused" && a.play());
                  held.delete(target);
                } else {
                  const running = target
                    .getAnimations({ subtree: true })
                    .filter((a) => a instanceof CSSAnimation && a.playState === "running");
                  running.forEach((a) => a.pause());
                  held.set(target, [...(held.get(target) ?? []), ...running]);
                }
              }
            },
            { rootMargin: "100px 0px" },
          )
        : null;
    els.forEach((el) => io?.observe(el));

    // 2 · skip painting far-away sections, with exact placeholder heights
    const measure = () => {
      els.forEach((el) => (el.style.contentVisibility = "visible"));
      // contain-intrinsic-size is the content height: padding and borders are added on top
      const heights = els.map((el) => {
        const s = getComputedStyle(el);
        const box = ["paddingTop", "paddingBottom", "borderTopWidth", "borderBottomWidth"] as const;
        return el.offsetHeight - box.reduce((t, k) => t + parseFloat(s[k]), 0);
      });
      els.forEach((el, i) => {
        el.style.containIntrinsicSize = `auto ${heights[i]}px`;
        el.style.contentVisibility = "auto";
      });
    };
    let idle = 0;
    const start = () => {
      measure();
      ScrollTrigger.refresh();
    };
    const raf = requestAnimationFrame(() => (idle = window.setTimeout(start, 600)));
    let resizeT = 0;
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return; // mobile URL-bar height changes don't count
      width = window.innerWidth;
      clearTimeout(resizeT);
      resizeT = window.setTimeout(start, 250);
    };
    window.addEventListener("resize", onResize);

    return () => {
      io?.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      clearTimeout(resizeT);
      window.removeEventListener("resize", onResize);
      els.forEach((el) => {
        el.style.contentVisibility = "";
        el.style.containIntrinsicSize = "";
      });
    };
  }, []);
  return null;
}
