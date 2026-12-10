"use client";

import { Coffee, Star } from "lucide-react";
import { QrGlyph } from "./phone-screens";
import { play, useLive, useLoop } from "./live";
import { cn } from "@/lib/utils";

const EASE = "cubic-bezier(.16,1,.3,1)";
const NAMES = ["Sam K.", "Priya M.", "Leo D.", "Ana R.", "Tom W.", "Mei L.", "Jon B.", "Zoe F."];
const SAYS = [
  "Best flat white in town.",
  "Friendly staff, quick service.",
  "Lovely spot for brunch.",
  "Great coffee, great music.",
  "Always a warm welcome.",
  "Pastries were amazing.",
  "Cosy and quiet. Perfect.",
  "Will be back tomorrow.",
];
const STEPS = 7;
const TONE = ["bg-g-blue", "bg-g-red", "bg-g-yellow", "bg-g-green"];

/**
 * The final CTA's live scene: the printed QR card tilts out of the top of the poster, the Google
 * rating card climbs from 4.2 to 4.8 as reviews add up, and "New 5★ review" notifications stack in
 * underneath. Runs only on screen; reduced motion shows the end state (4.8).
 */
export function FinalCtaScene() {
  const [root, live] = useLive<HTMLDivElement>();
  const n = useLoop(1500, live);
  const step = live ? n % (STEPS + 2) : STEPS; // hold the top value for two beats, then restart
  const s = Math.min(step, STEPS);
  const rating = (4.2 + s * (0.6 / STEPS)).toFixed(1);
  const count = 212 + s * 5;
  const shown = [0, 1, 2].map((k) => n - k).filter((v) => v >= 0);

  return (
    <div
      ref={root}
      aria-hidden
      className="relative w-[27rem] max-bp1200:w-[24rem] max-bp576:w-full"
    >
      {/* QR card breaking out of the top */}
      <div className="absolute -top-28 -left-14 z-0 w-[11rem] -rotate-6 bg-white p-3 pb-4 text-ink shadow-[0_40px_60px_-30px_rgb(0_0_0/0.6)] motion-safe:[animation:bob_6s_ease-in-out_infinite] max-bp992:hidden">
        <p className="text-center text-[0.75rem] font-semibold">How was your visit?</p>
        <div className="relative mt-2 overflow-hidden">
          <QrGlyph seed={1} className="w-full fill-current text-ink" />
          <span className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_70%,rgb(59_125_242/0.25)_96%,var(--color-g-blue)_96%)] motion-safe:[animation:sweep-y_1.6s_ease-in-out_infinite_alternate] motion-reduce:hidden" />
        </div>
      </div>

      {/* rating card */}
      <div className="relative z-10 ml-10 bg-white p-5 text-ink shadow-[0_40px_70px_-30px_rgb(0_0_0/0.6)] max-bp992:ml-0">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5">
            <span aria-hidden className="grid size-9 place-items-center bg-g-red text-white">
              <Coffee className="size-5" strokeWidth={2.25} />
            </span>
            <span>
              <span className="block text-[0.9375rem] font-semibold">Corner Café</span>
              <span className="block text-[0.75rem] text-muted">Google reviews</span>
            </span>
          </span>
          <span className="bg-success-soft px-2 py-1 text-[0.75rem] font-semibold text-success">
            +{s * 5} this week
          </span>
        </div>
        <div className="mt-4 flex items-end gap-4">
          <span
            key={rating}
            className="font-display text-[4rem] leading-[0.85] font-semibold tracking-[-0.04em] tabular-nums"
            style={play(live, `roll-in 0.45s ${EASE} both`)}
          >
            {rating}
          </span>
          <span className="pb-1">
            <span className="flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-5 fill-star text-star" />
              ))}
            </span>
            <span className="mt-1 block text-[0.8125rem] text-copy tabular-nums">
              {count} reviews
            </span>
          </span>
        </div>
      </div>

      {/* notifications */}
      <div className="relative z-10 mt-3 ml-10 flex h-[13.5rem] flex-col gap-2 max-bp992:ml-0">
        {shown.map((v, i) => (
          <div
            key={v}
            className={cn(
              "flex items-center gap-3 bg-white/95 p-3 text-ink shadow-[0_24px_40px_-24px_rgb(0_0_0/0.6)] transition-opacity duration-500",
              i === 1 && "opacity-80",
              i === 2 && "opacity-50",
            )}
            style={i === 0 ? play(live, `pop-in 0.5s ${EASE} both`) : undefined}
          >
            <span
              className={cn(
                "grid size-9 shrink-0 place-items-center text-[0.8125rem] font-bold text-white",
                TONE[v % 4],
                v % 4 === 2 && "text-ink",
              )}
            >
              {NAMES[v % NAMES.length].slice(0, 1)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2 text-[0.8125rem] font-semibold">
                New 5★ review · {NAMES[v % NAMES.length]}
                <span className="shrink-0 text-[0.75rem] font-normal text-muted">
                  {i === 0 ? "now" : `${i}m`}
                </span>
              </span>
              <span className="block truncate text-[0.8125rem] text-copy">
                {SAYS[v % SAYS.length]}
              </span>
            </span>
          </div>
        ))}
      </div>

      {/* round sticker */}
      <span className="absolute -right-8 -bottom-8 z-20 grid size-24 rotate-12 place-items-center rounded-full bg-g-yellow text-center font-display text-[0.9375rem] leading-tight font-semibold text-ink shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] max-bp576:hidden">
        No app
        <br />
        needed
      </span>
    </div>
  );
}
