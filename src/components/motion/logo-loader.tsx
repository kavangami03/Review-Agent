"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Logo } from "@/components/layout/logo";

const SEEN = "ra-intro";

/**
 * Intro (~1.6 s, once per tab session): the four-colour wordmark sits big in the middle of a white
 * sheet and fills with colour letter by letter, like a progress bar, with a four-colour bar ticking
 * along underneath. Then the sheet lifts away while the wordmark shrinks and flies into the header
 * logo's spot, and hands over to the real header logo.
 *
 * First frame is server-rendered (pale letters, no JS needed). Skipped for reduced motion and on
 * repeat views (the inline script in the layout marks the page before first paint, so it never
 * flashes). The shared CSS failsafe removes it after 4 s if JavaScript fails. The page and its LCP
 * headline render underneath the whole time. 60fps: transform + opacity only.
 */
export function LogoLoader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const done = () => {
        gsap.set(el, { display: "none" });
        try {
          sessionStorage.setItem(SEEN, "1");
        } catch {}
      };
      if (
        document.documentElement.dataset.intro === "seen" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return done();

      const q = gsap.utils.selector(el);
      const mark = q("[data-mark]")[0] as HTMLElement;
      const sheet = q("[data-sheet]")[0];
      const fills = q(".logo-fill");
      const fillsIn = q(".logo-fill-in");
      const bar = q("[data-bar]");
      const target = document.querySelector<HTMLElement>("[data-header-logo] .logo");

      // the header logo stays hidden under the flight and shows already filled when it lands
      target?.classList.add("logo-still");
      if (target) gsap.set(target, { autoAlpha: 0 });

      const fill = 1.05;
      const each = fill / fills.length;
      const tl = gsap.timeline({ onComplete: done });

      tl.fromTo(
        fills,
        { yPercent: 100, y: 0 },
        { yPercent: 0, duration: 0.42, ease: "power2.out", stagger: each },
        0.1,
      )
        .fromTo(
          fillsIn,
          { yPercent: -100, y: 0 },
          { yPercent: 0, duration: 0.42, ease: "power2.out", stagger: each },
          0.1,
        )
        .fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, duration: fill / 4, ease: "none", stagger: fill / 4 },
          0.1,
        )
        // the i's dot hops as its letter fills (4th glyph), as in the brand GIF
        .to(
          q(".logo-dot"),
          {
            transformOrigin: "50% 100%",
            keyframes: [
              { yPercent: -190, scaleX: 0.94, scaleY: 1.08, duration: 0.26, ease: "power2.out" },
              { yPercent: 0, scaleX: 1.14, scaleY: 0.86, duration: 0.2, ease: "power2.in" },
              { scaleX: 1, scaleY: 1, duration: 0.16, ease: "power1.out" },
            ],
          },
          0.1 + 3 * each + 0.12,
        );

      // flight: measured when it starts, so it lands exactly on the header logo at any width
      const FLY = 0.75;
      tl.add(() => {
        const to = target?.getBoundingClientRect();
        if (!to || !to.width) {
          gsap.to(mark, { autoAlpha: 0, scale: 0.9, duration: 0.4, ease: "power2.in" });
          return;
        }
        const from = mark.getBoundingClientRect();
        gsap.to(mark, {
          x: to.left - from.left,
          y: to.top - from.top,
          scale: to.width / from.width,
          duration: FLY,
          ease: "expo.inOut",
          onComplete: () => void gsap.set(target, { autoAlpha: 1 }),
        });
      }, ">+0.12")
        .to(q("[data-track]"), { autoAlpha: 0, y: 12, duration: 0.3, ease: "power2.in" }, "<")
        .to(sheet, { yPercent: -100, duration: FLY, ease: "expo.inOut" }, "<+0.05");
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="kga-loader kga-logo-loader pointer-events-none">
      <div data-sheet className="absolute inset-0 bg-canvas" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center gap-[clamp(1.25rem,2.5vw,2rem)]">
          <div data-mark className="origin-top-left">
            <Logo className="logo-still text-[clamp(2.75rem,8vw,8.5rem)]" />
          </div>
          <div data-track className="grid h-1 w-[clamp(8rem,14vw,13rem)] grid-cols-4 bg-line/60">
            <span data-bar className="origin-left bg-g-blue" style={{ transform: "scaleX(0)" }} />
            <span data-bar className="origin-left bg-g-red" style={{ transform: "scaleX(0)" }} />
            <span data-bar className="origin-left bg-g-yellow" style={{ transform: "scaleX(0)" }} />
            <span data-bar className="origin-left bg-g-green" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
