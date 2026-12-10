"use client";

import type { CSSProperties } from "react";
import { Crown, MapPin, Plus, Search, Star } from "lucide-react";
import { play, TypeText, useLive, useLoop } from "./live";
import { cn } from "@/lib/utils";

const EASE = "cubic-bezier(.16,1,.3,1)";
/** the new competitor is added (typed link + button press) this many seconds after the map shows */
const ADD_AT = 2.2;
const CYCLE = 4200;

const YOU = { name: "Corner Café", rating: 4.8 };
const COMPS = [
  {
    name: "Bean Barn",
    init: "BB",
    rating: 4.3,
    reviews: 528,
    month: 12,
    mood: [6, 2, 2],
    words: ["slow service", "noisy", "pastries"],
    at: "left-[18%] top-[22%] max-bp768:left-[30%] max-bp768:top-[36%]",
  },
  {
    name: "Daily Grind",
    init: "DG",
    rating: 4.1,
    reviews: 207,
    month: 6,
    mood: [5, 2, 3],
    words: ["cold coffee", "rude", "cosy"],
    at: "left-[14%] top-[70%] max-bp768:left-[30%] max-bp768:top-[74%]",
  },
  {
    name: "Brew Lab",
    init: "BL",
    rating: 4.5,
    reviews: 389,
    month: 9,
    mood: [7, 2, 1],
    words: ["pricey", "small tables", "latte art"],
    at: "left-[48%] top-[72%] max-bp768:left-[68%] max-bp768:top-[64%]",
    added: true,
  },
];
const MOOD = ["bg-g-green", "bg-g-yellow", "bg-g-red"];
const BAD = new Set(["slow service", "noisy", "cold coffee", "rude", "pricey", "small tables"]);

/** Google-Maps-like rating tag pin (square, with a pointer). */
function Pin({
  label,
  rating,
  you,
  active,
  className,
  style,
}: {
  label: string;
  rating: number;
  you?: boolean;
  active?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const dark = you || active;
  return (
    <span
      className={cn("absolute z-10 -translate-x-1/2 -translate-y-full pb-1.5", className)}
      style={style}
    >
      <span
        className={cn(
          "relative flex items-center gap-1.5 px-2.5 py-1.5 text-[0.8125rem] font-semibold whitespace-nowrap shadow-[0_10px_24px_-12px_rgb(27_30_35/0.7)] transition-[background-color,color] duration-300",
          you
            ? "bg-g-blue text-white"
            : active
              ? "bg-ink text-white"
              : "bg-white text-ink ring-1 ring-black/10",
        )}
      >
        {you && <Crown className="size-3.5 text-g-yellow" />}
        {label}
        <span className={cn("inline-flex items-center gap-0.5", dark ? "text-white" : "text-ink")}>
          {rating.toFixed(1)}
          <Star className="size-3 fill-star text-star" />
        </span>
      </span>
      <span
        className={cn(
          "absolute bottom-0 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 transition-colors duration-300",
          you ? "bg-g-blue" : active ? "bg-ink" : "bg-white",
        )}
      />
    </span>
  );
}

/**
 * Competitor analysis as a live map scene: a Google-Maps-style map with square rating pins for you
 * (blue, crown) and the cafés nearby. A Maps link types into the search bar and "Brew Lab" drops onto
 * the map; then the side panel cycles through each competitor's scorecard: rating and reviews against
 * yours, the mood of their last 10 reviews, and what their customers say. Floating cards: your rank
 * nearby and the complaints you can beat them on. Reduced motion shows the finished map.
 */
export function CompetitorDemo() {
  const [root, live] = useLive<HTMLDivElement>();
  const n = useLoop(CYCLE, live);
  const sel = live ? n % COMPS.length : 0;
  const c = COMPS[sel];
  const ranked = [YOU, ...COMPS].sort((a, b) => b.rating - a.rating);

  return (
    <div ref={root} className="relative pb-14 max-bp1400:pb-0">
      {/* yellow slab behind */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[35%] -bottom-10 left-1/2 -z-10 w-[100vw] -translate-x-1/2 skew-y-2 overflow-hidden bg-g-yellow"
      >
        <span className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.35)_1.2px,transparent_1.5px)] bg-[size:22px_22px]" />
      </div>

      {/* the map window */}
      <div
        aria-hidden
        className="relative mx-auto h-[32rem] w-[min(100%,68rem)] overflow-hidden bg-surface-2 shadow-[0_60px_120px_-50px_rgb(27_30_35/0.55)] ring-1 ring-black/10 max-bp768:h-auto"
      >
        {/* map art */}
        <div className="absolute inset-0 max-bp768:relative max-bp768:h-[24rem]">
          <span className="absolute -top-10 left-[60%] h-[140%] w-16 rotate-[18deg] bg-g-blue-soft" />
          <span className="absolute top-[38%] left-[22%] h-[30%] w-[20%] bg-g-green-soft" />
          <span className="absolute top-[30%] -left-10 h-4 w-[130%] -rotate-[8deg] bg-white shadow-[0_0_0_1px_var(--color-line)]" />
          <span className="absolute top-[80%] -left-10 h-3 w-[130%] rotate-[4deg] bg-white shadow-[0_0_0_1px_var(--color-line)]" />
          <span className="absolute -top-10 left-[40%] h-[140%] w-4 rotate-[6deg] bg-white shadow-[0_0_0_1px_var(--color-line)]" />
          <span className="absolute -top-10 left-[8%] h-[140%] w-3 -rotate-[10deg] bg-white shadow-[0_0_0_1px_var(--color-line)]" />
          <span className="absolute top-[62%] left-[24%] font-mono text-[0.75rem] text-success max-bp768:hidden">
            Riverside Park
          </span>

          {/* search bar */}
          <div className="absolute top-4 left-4 z-20 flex w-[min(calc(100%-2rem),24rem)] items-center gap-2 bg-white p-1.5 shadow-[0_14px_30px_-16px_rgb(27_30_35/0.6)] ring-1 ring-black/10">
            <Search className="ml-1.5 size-4 shrink-0 text-muted" />
            <div className="min-w-0 flex-1 overflow-hidden font-mono text-[0.8125rem] whitespace-nowrap text-ink max-bp390:text-[0.75rem]">
              <TypeText
                key={`t-${live}`}
                text="goo.gl/maps/BrewLab"
                delay={0.4}
                cps={18}
                live={live}
              />
            </div>
            <span
              key={`b-${live}`}
              className="inline-flex shrink-0 items-center gap-1 bg-ink px-3 py-2 text-[0.75rem] font-semibold text-white"
              style={play(live, `btn-press 0.4s ease-out ${ADD_AT - 0.15}s both`)}
            >
              <Plus className="size-3.5" />
              <span className="max-bp576:hidden">Add</span>
            </span>
          </div>

          {/* pins */}
          {live && (
            <span className="absolute top-[52%] left-[33%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-g-blue/40 max-bp768:left-[50%]">
              <span className="absolute inset-0 animate-ping rounded-full bg-g-blue/60" />
            </span>
          )}
          <Pin
            label="You"
            rating={YOU.rating}
            you
            className="top-[52%] left-[33%] max-bp768:left-[50%]"
          />
          {COMPS.map((p, i) => (
            <Pin
              key={`${p.name}-${live}`}
              label={p.name}
              rating={p.rating}
              active={i === sel}
              className={p.at}
              style={play(
                live,
                `pop-in 0.55s ${EASE} ${p.added ? ADD_AT + 0.25 : 0.3 + i * 0.15}s both`,
              )}
            />
          ))}
        </div>

        {/* scorecard panel */}
        <div className="absolute top-4 right-4 bottom-4 z-20 flex w-[22rem] flex-col bg-white p-5 shadow-[0_24px_50px_-24px_rgb(27_30_35/0.6)] ring-1 ring-black/10 max-bp768:static max-bp768:w-auto max-bp768:shadow-none max-bp768:ring-0">
          <div
            key={`${sel}-${live}`}
            className="flex flex-1 flex-col"
            style={play(live, `pop-in 0.5s ${EASE} both`)}
          >
            <div className="flex items-center gap-2.5">
              <span className="grid size-10 shrink-0 place-items-center bg-ink text-[0.8125rem] font-bold text-white">
                {c.init}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[1rem] font-semibold text-ink">{c.name}</span>
                <span className="block text-[0.75rem] text-muted">Competitor · 0.3 mi</span>
              </span>
              <MapPin className="size-4 text-g-red" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="bg-surface-2 p-3">
                <p className="text-[0.75rem] text-muted">Rating</p>
                <p className="mt-1 flex items-center gap-1 font-display text-[1.75rem] leading-none font-semibold text-ink">
                  {c.rating.toFixed(1)} <Star className="size-4 fill-star text-star" />
                </p>
                <p className="mt-1.5 text-[0.75rem] font-semibold text-success">
                  You lead by {(YOU.rating - c.rating).toFixed(1)}
                </p>
              </div>
              <div className="bg-surface-2 p-3">
                <p className="text-[0.75rem] text-muted">Reviews</p>
                <p className="mt-1 font-display text-[1.75rem] leading-none font-semibold text-ink tabular-nums">
                  {c.reviews}
                </p>
                <p className="mt-1.5 text-[0.75rem] font-semibold text-copy">
                  +{c.month} this month
                </p>
              </div>
            </div>

            <p className="mt-4 text-[0.75rem] font-semibold text-ink">Their last 10 reviews</p>
            <div className="mt-2 grid grid-cols-10 gap-1">
              {c.mood
                .flatMap((m, k) => Array.from({ length: m }, () => MOOD[k]))
                .map((tone, i) => (
                  <span
                    key={i}
                    className={cn("aspect-square", tone)}
                    style={play(live, `sq-pop 0.4s ease-out ${0.2 + i * 0.05}s both`)}
                  />
                ))}
            </div>

            <p className="mt-4 text-[0.75rem] font-semibold text-ink">Their customers say</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {c.words.map((w, i) => (
                <span
                  key={w}
                  className={cn(
                    "px-2 py-1 text-[0.75rem] font-semibold",
                    BAD.has(w) ? "bg-danger-soft text-danger" : "bg-success-soft text-success",
                  )}
                  style={play(live, `pop-in 0.4s ${EASE} ${0.7 + i * 0.12}s both`)}
                >
                  {w}
                </span>
              ))}
            </div>

            <div className="mt-auto flex gap-1.5 pt-4">
              {COMPS.map((p, i) => (
                <span
                  key={p.name}
                  className={cn("size-2.5", i === sel ? "bg-ink" : "bg-line-strong")}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== floating cards (stack under the map below 1400) ===== */}
      <div
        aria-hidden
        className="max-bp1400:mt-10 max-bp1400:flex max-bp1400:flex-wrap max-bp1400:items-start max-bp1400:justify-center max-bp1400:gap-5"
      >
        <div
          data-in="fly-l"
          data-in-delay="0.8"
          className="absolute top-[14%] -left-8 z-30 w-[14rem] -rotate-2 bg-white p-4 shadow-[0_40px_70px_-30px_rgb(27_30_35/0.55)] ring-1 ring-black/5 max-bp1400:static max-bp390:w-full"
        >
          <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
            <span className="grid size-7 place-items-center bg-g-blue text-white">
              <Crown className="size-4" />
            </span>
            Nearby ranking
          </p>
          <ol className="mt-3 space-y-1">
            {ranked.map((b, i) => (
              <li
                key={b.name}
                className={cn(
                  "flex items-center justify-between gap-3 px-2 py-1.5 text-[0.8125rem]",
                  b.name === YOU.name ? "bg-g-blue text-white" : "text-ink",
                )}
              >
                <span className="font-medium">
                  {i + 1}. {b.name}
                </span>
                <span className="font-semibold tabular-nums">{b.rating.toFixed(1)}</span>
              </li>
            ))}
          </ol>
        </div>

        <div
          data-in="fly-r"
          data-in-delay="1"
          className="absolute bottom-0 left-[8%] z-30 w-[19rem] rotate-1 bg-white p-4 shadow-[0_40px_70px_-30px_rgb(27_30_35/0.55)] ring-1 ring-black/5 max-bp1400:static max-bp390:w-full"
        >
          <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
            <span className="grid size-7 place-items-center bg-g-red font-bold text-white">!</span>
            Where you can win
          </p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 leading-none">
            <span className="text-[1.375rem] font-semibold text-danger">slow service</span>
            <span className="text-[1rem] font-semibold text-g-red">cold coffee</span>
            <span className="text-[1.125rem] font-semibold text-danger">noisy</span>
            <span className="text-[0.875rem] font-semibold text-copy">pricey</span>
            <span className="text-[0.875rem] font-semibold text-copy">rude</span>
          </p>
        </div>
      </div>
    </div>
  );
}
