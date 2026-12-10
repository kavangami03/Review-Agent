"use client";

import { Check, Flag, QrCode, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QrGlyph } from "./phone-screens";
import { play, TypeText, useLive, useLoop } from "./live";
import { cn } from "@/lib/utils";

const EASE = "cubic-bezier(.16,1,.3,1)";
const demo = (plan: string) =>
  `mailto:hello@reviewagent.example?subject=${encodeURIComponent(`${plan} plan`)}`;

const PLANS = [
  {
    name: "Starter",
    price: 19,
    for: "One spot, one QR code.",
    head: "bg-g-yellow",
    features: [
      "1 QR code",
      "Branded customer page + private feedback",
      "4 print templates",
      "Dashboard and inbox with email alerts",
    ],
  },
  {
    name: "Standard",
    price: 39,
    for: "Every table, every location.",
    head: "bg-g-blue",
    popular: true,
    features: [
      "Everything in Starter",
      "Unlimited QR codes",
      "Multiple locations",
      "QR comparison + weak-QR alerts",
      "CSV and PDF exports",
    ],
  },
  {
    name: "Pro",
    price: 79,
    for: "Replies and reporting on autopilot.",
    head: "bg-g-green",
    features: [
      "Everything in Standard",
      "Google reviews synced",
      "AI replies + auto-reply to 4–5★",
      "Removal Center",
      "Executive multi-location dashboard",
    ],
  },
] as const;

/* ------------------------------------------------------------------ scenes */

/** Starter: one table stand; a phone slides in, scans it, and a new 5★ review pops up. */
function StarterScene({ live }: { live: boolean }) {
  const n = useLoop(3600, live);
  return (
    <div
      key={`s-${n}-${live}`}
      className="relative flex h-full w-full items-end justify-center pb-5"
    >
      {/* table top */}
      <span className="absolute inset-x-6 bottom-5 h-2 bg-white/70" />
      {/* tent card */}
      <span className="relative mb-2 w-[7.25rem] bg-white p-2.5 pb-2 text-center shadow-[0_18px_30px_-18px_rgb(27_30_35/0.8)]">
        <span className="block text-[0.75rem] leading-tight font-semibold text-ink">
          Rate your visit
        </span>
        <span className="relative mt-1.5 block overflow-hidden">
          <QrGlyph seed={2} className="w-full fill-current text-ink" />
          {live && (
            <span
              className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_70%,rgb(46_158_85/0.25)_96%,var(--color-g-green)_96%)]"
              style={{ animation: "sweep-y 0.7s ease-in-out 0.9s 2 alternate both" }}
            />
          )}
        </span>
      </span>
      {/* phone */}
      <span
        className="absolute right-[12%] bottom-7 h-[7.5rem] w-[4.25rem] rotate-6 rounded-[0.9rem] bg-ink p-1 shadow-[0_24px_40px_-20px_rgb(0_0_0/0.8)]"
        style={play(live, `slide-in 0.6s ${EASE} 0.2s both`)}
      >
        <span className="grid h-full w-full place-items-center rounded-[0.65rem] bg-white">
          <span className="relative size-9">
            <span className="absolute top-0 left-0 size-2.5 border-t-2 border-l-2 border-g-green" />
            <span className="absolute top-0 right-0 size-2.5 border-t-2 border-r-2 border-g-green" />
            <span className="absolute bottom-0 left-0 size-2.5 border-b-2 border-l-2 border-g-green" />
            <span className="absolute right-0 bottom-0 size-2.5 border-r-2 border-b-2 border-g-green" />
          </span>
        </span>
      </span>
      {/* new review */}
      <span
        className="absolute top-4 left-[10%] flex items-center gap-1.5 bg-white px-2.5 py-1.5 text-[0.75rem] font-semibold text-ink shadow-[0_14px_24px_-14px_rgb(27_30_35/0.8)]"
        style={play(live, `drop-in 0.5s ${EASE} 2s both`)}
      >
        +1 review
        <span className="flex">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="size-3 fill-star text-star" />
          ))}
        </span>
      </span>
    </div>
  );
}

const PLAN_A = [
  "left-[6%] top-[14%]",
  "left-[30%] top-[14%]",
  "left-[54%] top-[14%]",
  "left-[6%] top-[52%]",
  "left-[30%] top-[52%]",
  "left-[54%] top-[52%]",
];
const PLAN_B = [
  "left-[8%] top-[12%]",
  "left-[40%] top-[12%]",
  "left-[8%] top-[56%]",
  "left-[40%] top-[56%]",
  "left-[24%] top-[34%]",
];
const LOCS = ["Downtown", "Harbour"];

/** Standard: a floor plan; a QR stand drops onto every table, then the next location. */
function StandardScene({ live }: { live: boolean }) {
  const n = useLoop(3800, live);
  const loc = live ? n % 2 : 0;
  const tables = loc ? PLAN_B : PLAN_A;
  return (
    <div className="flex w-full max-w-[19rem] flex-col gap-2">
      <span className="flex gap-1">
        {LOCS.map((l, i) => (
          <span
            key={l}
            className={cn(
              "px-2 py-1 text-[0.75rem] font-semibold transition-colors duration-300",
              i === loc ? "bg-white text-ink" : "bg-black/20 text-white",
            )}
          >
            {l}
          </span>
        ))}
        <span className="ml-auto bg-black/20 px-2 py-1 font-mono text-[0.75rem] font-semibold text-white">
          {tables.length} QR
        </span>
      </span>
      <span
        key={`f-${n}-${live}`}
        className="relative block h-[6.75rem] bg-white shadow-[0_18px_30px_-18px_rgb(27_30_35/0.8)]"
      >
        {/* counter */}
        <span className="absolute top-[10%] right-[5%] bottom-[10%] w-[16%] bg-surface-2 ring-1 ring-line" />
        {tables.map((at, i) => (
          <span
            key={at}
            className={cn("absolute h-[32%] w-[22%] bg-surface-2 ring-1 ring-line", at)}
          >
            <span
              className="absolute inset-0 m-auto grid size-6 place-items-center bg-g-blue text-white"
              style={play(live, `drop-in 0.45s ${EASE} ${0.3 + i * 0.22}s both`)}
            >
              <QrCode className="size-4" />
            </span>
          </span>
        ))}
      </span>
    </div>
  );
}

/** Pro: a 5★ Google review arrives, an AI reply types in your tone and posts; a flagged one waits. */
function ProScene({ live }: { live: boolean }) {
  const n = useLoop(5200, live);
  return (
    <div key={`p-${n}-${live}`} className="flex w-full max-w-[17.5rem] flex-col gap-1">
      <span
        className="block bg-white px-2.5 py-2 shadow-[0_14px_24px_-14px_rgb(27_30_35/0.8)]"
        style={play(live, `pop-in 0.45s ${EASE} 0.1s both`)}
      >
        <span className="flex items-center justify-between text-[0.75rem] font-semibold text-ink">
          Sam K.
          <span className="flex">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-3 fill-star text-star" />
            ))}
          </span>
        </span>
        <span className="mt-0.5 block text-[0.75rem] text-copy">Best flat white in town.</span>
      </span>
      <span
        className="ml-5 block bg-white px-2.5 py-2 shadow-[0_14px_24px_-14px_rgb(27_30_35/0.8)]"
        style={play(live, `pop-in 0.45s ${EASE} 0.7s both`)}
      >
        <span className="flex items-center justify-between text-[0.75rem] font-semibold text-success">
          <span className="flex items-center gap-1">
            <Sparkles className="size-3.5" /> AI reply
          </span>
          <span
            className="bg-success px-1.5 py-0.5 text-white"
            style={play(live, `pop-in 0.35s ${EASE} 3.4s both`)}
          >
            Posted
          </span>
        </span>
        <span className="mt-0.5 block min-h-[2lh] text-[0.75rem] leading-snug text-ink">
          <TypeText
            text="Thanks, Sam! See you for another flat white soon."
            delay={1}
            cps={24}
            live={live}
          />
        </span>
      </span>
      <span
        className="flex items-center gap-1.5 self-start bg-black/20 px-2 py-1 text-[0.75rem] font-semibold text-white"
        style={play(live, `pop-in 0.4s ${EASE} 3.9s both`)}
      >
        <Flag className="size-3.5" /> Spam review reported
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ plans */

/**
 * Three plans (the portal's real prices) on a blue slab. Each is topped by a large live scene showing
 * what it unlocks: one table stand being scanned (Starter), a floor plan filling with QR stands across
 * locations (Standard, lifted on the four-colour block), an AI reply posting itself (Pro). A floating
 * card lists what every plan includes. Loops run only on screen; reduced motion shows still scenes.
 */
export function PricingPlans() {
  const [root, live] = useLive<HTMLDivElement>();
  return (
    <div ref={root} className="relative">
      {/* blue slab */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[42%] -bottom-12 left-1/2 -z-10 w-[100vw] -translate-x-1/2 -skew-y-2 overflow-hidden bg-g-blue"
      >
        <span className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.22)_1.2px,transparent_1.5px)] bg-[size:22px_22px]" />
      </div>

      {/* floating: in every plan */}
      <div
        aria-hidden
        data-in="fly-l"
        data-in-delay="0.9"
        className="absolute top-6 -left-28 z-20 w-[13rem] -rotate-3 bg-white p-4 shadow-[0_40px_70px_-30px_rgb(27_30_35/0.55)] ring-1 ring-black/5 max-bp1500:hidden"
      >
        <p className="text-[0.8125rem] font-semibold text-ink">In every plan</p>
        <ul className="mt-2.5 space-y-1.5">
          {["Branded review page", "Private feedback", "Print-ready QR"].map((t, i) => (
            <li key={t} className="flex items-center gap-2 text-[0.8125rem] text-copy">
              <span
                className={cn(
                  "grid size-4 shrink-0 place-items-center text-white",
                  ["bg-g-blue", "bg-g-red", "bg-g-green"][i],
                )}
              >
                <Check className="size-3" />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>

      <ul
        data-in="deal"
        className="grid grid-cols-3 gap-5 max-bp992:mx-auto max-bp992:max-w-[34rem] max-bp992:grid-cols-1"
      >
        {PLANS.map((p) => {
          const popular = "popular" in p && p.popular;
          return (
            <li key={p.name} className={cn("relative", popular && "-mt-4 max-bp992:mt-0")}>
              {popular && (
                <span
                  aria-hidden
                  className="absolute inset-0 translate-x-3 translate-y-3 bg-g-yellow"
                />
              )}
              <div className="relative flex h-full flex-col bg-canvas shadow-[0_30px_60px_-30px_rgb(27_30_35/0.7)] ring-1 ring-black/5">
                <div
                  aria-hidden
                  className={cn(
                    "relative isolate grid h-[10.75rem] place-items-center overflow-hidden px-5",
                    p.head,
                  )}
                >
                  <span className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.25)_1px,transparent_1.3px)] bg-[size:16px_16px]" />
                  {p.name === "Starter" && <StarterScene live={live} />}
                  {p.name === "Standard" && <StandardScene live={live} />}
                  {p.name === "Pro" && <ProScene live={live} />}
                </div>
                <div className="flex flex-1 flex-col px-6 pt-5 pb-6 max-bp481:px-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-[1.375rem] font-semibold text-ink">
                        {p.name}
                      </h3>
                      <p className="mt-0.5 text-[0.9375rem] text-copy max-bp576:text-[1rem]">
                        {p.for}
                      </p>
                    </div>
                    {popular && (
                      <span className="shrink-0 bg-g-blue px-2 py-1 text-[0.75rem] font-semibold text-white">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-3 flex items-baseline gap-1 text-ink">
                    <span className="font-display text-[2.75rem] leading-none font-semibold tracking-[-0.04em]">
                      ${p.price}
                    </span>
                    <span className="text-[0.9375rem] text-muted">/ month</span>
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                    {p.features.map((f, i) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-[0.9375rem] text-copy max-bp576:text-[1rem]"
                      >
                        <span
                          className={cn(
                            "mt-0.5 grid size-5 shrink-0 place-items-center text-white",
                            i === 0 && p.name !== "Starter" ? "bg-ink" : "bg-g-green",
                          )}
                          style={play(live, `pop-in 0.4s ${EASE} ${0.2 + i * 0.08}s both`)}
                        >
                          <Check aria-hidden className="size-3.5" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <Button
                      href={demo(p.name)}
                      variant={popular ? "primary" : "outline"}
                      arrow="right"
                      className="w-full"
                    >
                      Get {p.name}
                    </Button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
