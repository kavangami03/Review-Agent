"use client";

import { useRef, type ReactNode } from "react";
import { gsap, motionQueries, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

const EASE = "expo.out";

/**
 * Section entrances (Stripe / Apple calm), written as data attributes on server-rendered markup inside
 * this wrapper. Every effect plays once when it scrolls into view, uses transform + opacity only, and
 * ends at the element's natural state (no lingering 3D or scale, so text stays pixel-sharp).
 *
 * - `words`   headline lines slide up from behind an invisible edge, one after another
 * - `stagger` / `deal`  children rise and fade in one after another
 * - anything else (`window`, `tag`, `up`, `fly-l`, `fly-r`, `drop`)  a soft rise + fade
 * Optional `data-in-delay="0.3"`. Without JavaScript or with reduced motion everything simply shows.
 */
export function Entry({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionQueries.motionOk, () => {
        const els = gsap.utils.toArray<HTMLElement>("[data-in]", root.current);
        els.forEach((el) => {
          const kind = el.dataset.in ?? "up";
          const delay = parseFloat(el.dataset.inDelay ?? "0");
          const st = { trigger: el, start: "top 88%", once: true };

          if (kind === "words") {
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (self) => {
                if (el.dataset.inDone) return;
                return gsap.from(self.lines, {
                  yPercent: 110,
                  duration: 1.1,
                  ease: EASE,
                  stagger: 0.1,
                  delay,
                  scrollTrigger: st,
                  onComplete: () => {
                    el.dataset.inDone = "1";
                    // let the highlight marker spill past the line edges again
                    self.masks.forEach((m) => ((m as HTMLElement).style.overflow = "visible"));
                  },
                });
              },
            });
            return;
          }

          if (kind === "stagger" || kind === "deal") {
            gsap.from(el.children, {
              y: kind === "deal" ? 60 : 24,
              opacity: 0,
              duration: 0.9,
              ease: EASE,
              stagger: kind === "deal" ? 0.1 : 0.05,
              delay,
              scrollTrigger: st,
            });
            return;
          }

          const lift = kind === "window" ? 60 : kind === "tag" ? 14 : 32;
          gsap.from(el, {
            y: lift,
            opacity: 0,
            duration: kind === "window" ? 1.1 : 0.9,
            ease: EASE,
            delay: kind === "window" ? delay + 0.15 : delay,
            scrollTrigger: st,
          });
        });
        ScrollTrigger.refresh();
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
