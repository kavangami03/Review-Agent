"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, Bell, Lock, QrCode, ShieldCheck, Smartphone, Star } from "lucide-react";
import scanPhoto from "@/assets/images/home/home-customer-scans-qr.jpg";
import happyPhoto from "@/assets/images/home/home-cafe-counter.jpg";
import ownerPhoto from "@/assets/images/home/home-owner-calls-back.jpg";
import { AskScreen, Phone, QrGlyph } from "./phone-screens";
import { play, TypeText, useLive, useLoop } from "./live";
import { ArrowText } from "@/components/ui/arrow-text";
import { cn } from "@/lib/utils";

const TILES = [
  {
    title: "Scan the QR",
    bg: "bg-g-blue text-white",
    fg: "text-white",
    num: "text-g-blue",
    mark: "text-white/15",
    sr: "Step 1: a customer scans the QR code on the table with their phone camera. No app needed.",
  },
  {
    title: "Tap one answer",
    bg: "bg-g-yellow text-ink",
    fg: "text-ink",
    num: "text-ink",
    mark: "text-ink/10",
    sr: "Step 2: the phone asks How was your experience, with two buttons: Great and Not great.",
  },
  {
    title: "Great → Google",
    bg: "bg-g-green text-white",
    fg: "text-white",
    num: "text-success",
    mark: "text-white/15",
    sr: "Step 3: a happy customer goes straight to your Google review form and posts five stars.",
  },
  {
    title: "Not great → only you",
    bg: "bg-g-red text-white",
    fg: "text-white",
    num: "text-danger",
    mark: "text-white/15",
    sr: "Step 4: an unhappy customer sends private feedback to you instead, so you can fix it. The Google link is still offered.",
  },
] as const;

/** Each tile loops on its own clock (different lengths, so the board feels like four live feeds). */
const LOOP = { scan: 4200, tap: 4400, google: 5600, inbox: 6000 };
const EASE = "cubic-bezier(.16,1,.3,1)";

/** One colour tile: label row (number square + title), dot texture, big number watermark. */
function Tile({
  i,
  extra,
  className,
  children,
}: {
  i: number;
  extra?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const t = TILES[i];
  return (
    <li
      className={cn(
        "relative isolate overflow-hidden shadow-[0_20px_36px_-28px_rgb(27_30_35/0.6)]",
        t.bg,
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.22)_1px,transparent_1.3px)] bg-[size:18px_18px]"
      />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-3 -bottom-14 -z-10 font-display text-[13rem] leading-none font-bold select-none",
          t.mark,
        )}
      >
        {i + 1}
      </span>
      <div className="relative z-10 flex items-center gap-3 px-5 pt-5">
        <span
          aria-hidden
          className={cn(
            "grid size-8 shrink-0 place-items-center bg-white font-display text-[1rem] font-bold",
            t.num,
          )}
        >
          {i + 1}
        </span>
        <h3
          className={cn(
            "font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.015em]",
            t.fg,
          )}
        >
          <ArrowText>{t.title}</ArrowText>
        </h3>
        {extra && <span className="ml-auto shrink-0">{extra}</span>}
      </div>
      <p className="sr-only">{t.sr}</p>
      {children}
    </li>
  );
}

const chip =
  "inline-flex items-center gap-1 bg-white px-2 py-1 text-[0.75rem] font-semibold whitespace-nowrap text-ink";

/**
 * "How it works" as four colour tiles, all visible at once (blue scan → yellow tap → green Google /
 * red private), the two outcomes stacked on the right with labelled arrows for the split. Every tile
 * plays its own short loop at the same time, like four live clips: scan line + "QR found" banner,
 * finger tap (Great, then Not great), a review typing in with stars and the rating ticking up, and a
 * private message arriving and being answered. Loops run only while on screen; reduced motion shows
 * the final, static state. Below 1200px the tiles go 2 × 2, below 768px they stack.
 */
export function FlowDemo() {
  const [root, live] = useLive<HTMLOListElement>();
  const scan = useLoop(LOOP.scan, live);
  const tap = useLoop(LOOP.tap, live);
  const google = useLoop(LOOP.google, live);
  const inbox = useLoop(LOOP.inbox, live);

  const badge =
    "absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 bg-white px-2.5 py-1.5 text-[0.8125rem] font-semibold whitespace-nowrap shadow-[0_10px_24px_-12px_rgb(27_30_35/0.6)] ring-1 ring-black/5";
  const nudge = "size-4 motion-safe:animate-[nudge-x_1.4s_ease-in-out_infinite]";

  return (
    <div className="relative">
      <ol
        ref={root}
        aria-label="How it works, step by step"
        className="grid h-[31rem] grid-cols-[4fr_4fr_5fr] grid-rows-2 gap-4 max-bp1200:h-auto max-bp1200:grid-cols-2 max-bp1200:grid-rows-none max-bp768:grid-cols-1"
      >
        {/* 1 · scan */}
        <Tile
          i={0}
          extra={
            <span className={chip}>
              <Smartphone aria-hidden className="size-3.5" /> No app
            </span>
          }
          className="row-span-2 max-bp1200:row-span-1 max-bp1200:h-[30rem] max-bp768:h-[27rem]"
        >
          <div aria-hidden className="absolute inset-x-5 top-[4.75rem] bottom-5">
            <div className="absolute top-0 left-0 w-[60%] max-w-[15rem] -rotate-3 bg-white p-2 pb-8 shadow-[0_24px_40px_-24px_rgb(27_30_35/0.7)]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={scanPhoto}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 60vw, 240px"
                  quality={75}
                  className="object-cover object-[45%_60%]"
                />
              </div>
              <p className="absolute bottom-2 left-3 font-mono text-[0.75rem] text-muted">
                at the counter
              </p>
            </div>

            <div className="absolute right-0 bottom-0 w-[11rem] rotate-3 bg-white p-3 text-ink shadow-[0_30px_50px_-24px_rgb(27_30_35/0.75)]">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center bg-primary text-[0.75rem] font-bold text-white">
                  CC
                </span>
                <span className="text-[0.75rem] font-semibold">Corner Café</span>
              </div>
              <p className="mt-2 text-[0.9375rem] leading-tight font-bold tracking-tight">
                How was your visit?
              </p>
              <div className="relative mt-2 overflow-hidden bg-surface-2 p-2">
                <QrGlyph className="w-full fill-ink" />
                {live && (
                  <span
                    className="absolute inset-x-2 top-2 bottom-2"
                    style={{ animation: "sweep-y 1.1s ease-in-out infinite alternate" }}
                  >
                    <span className="block h-0.5 bg-g-blue shadow-[0_0_10px_2px_rgb(59_125_242/0.6)]" />
                  </span>
                )}
              </div>
              <span className="absolute -top-3 -left-3 bg-ink px-2.5 py-1 text-[0.75rem] font-semibold text-white">
                Table 4
              </span>
            </div>

            {/* the phone camera found the code */}
            <div
              key={`scan-${scan}-${live}`}
              className="absolute bottom-[38%] left-[4%] flex w-[15rem] max-w-[80%] items-center gap-2.5 bg-white p-2.5 text-ink shadow-[0_18px_34px_-18px_rgb(27_30_35/0.7)]"
              style={play(live, `live-pop ${LOOP.scan}ms ${EASE} both`)}
            >
              <span className="grid size-8 shrink-0 place-items-center bg-g-blue text-white">
                <QrCode className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.8125rem] leading-tight font-semibold">
                  Corner Café
                </span>
                <span className="block text-[0.75rem] leading-tight text-muted">
                  Open feedback page
                </span>
              </span>
            </div>
          </div>
        </Tile>

        {/* 2 · tap */}
        <Tile i={1} className="row-span-2 max-bp1200:row-span-1 max-bp1200:h-[30rem]">
          <div
            aria-hidden
            className="absolute top-[4.5rem] left-1/2 origin-top -translate-x-1/2 scale-[0.7]"
          >
            <Phone className="h-[36rem] w-[18rem]">
              <AskScreen key={`tap-${tap}-${live}`} choice={tap % 2 ? "not" : "great"} tap={live} />
            </Phone>
          </div>
        </Tile>

        {/* 3 · Great → Google */}
        <Tile
          i={2}
          extra={<span className={chip}>Public</span>}
          className="flex flex-col pb-5 max-bp1200:min-h-[15rem]"
        >
          <div
            aria-hidden
            key={`google-${google}-${live}`}
            className="relative z-10 mt-4 flex flex-1 gap-3 px-5 max-bp576:flex-col"
          >
            <div className="flex min-w-0 flex-1 flex-col bg-white p-4 text-ink shadow-[0_20px_34px_-24px_rgb(27_30_35/0.7)]">
              <div className="flex items-center gap-3">
                <span className="relative size-10 shrink-0 overflow-hidden">
                  <Image
                    src={happyPhoto}
                    alt=""
                    fill
                    sizes="96px"
                    quality={75}
                    className="scale-[2.4] object-cover object-[78%_32%]"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-small font-semibold">Sam K.</p>
                  <span className="flex gap-0.5 text-[0.875rem] text-g-yellow">
                    {Array.from({ length: 5 }, (_, s) => (
                      <Star
                        key={s}
                        className="size-[1em] fill-current"
                        style={play(live, `star-pop 0.45s ${EASE} ${1.9 + s * 0.1}s both`)}
                      />
                    ))}
                  </span>
                </div>
                <span className="ml-auto self-start font-mono text-[0.75rem] text-muted">now</span>
              </div>
              <p className="mt-2 text-[0.875rem] leading-snug text-copy">
                <TypeText
                  text="“Lovely coffee and super friendly staff.”"
                  delay={0.4}
                  live={live}
                />
              </p>
              <p className="mt-auto flex items-center justify-between border-t border-line pt-2 text-[0.75rem] text-muted">
                Posted on Google <span className="font-semibold text-success">Public review</span>
              </p>
            </div>
            <div className="flex w-[8.5rem] shrink-0 flex-col justify-center bg-black/20 p-3 max-bp576:w-full max-bp576:flex-row max-bp576:items-center max-bp576:justify-between">
              <p className="text-[0.75rem] font-semibold">Google rating</p>
              <p className="mt-1 flex items-center gap-1.5 font-display text-[2.25rem] leading-none font-bold tabular-nums max-bp576:mt-0">
                <span className="relative inline-block h-[1em] overflow-hidden">
                  <span
                    className="flex flex-col"
                    style={
                      live
                        ? { animation: `tick-up 0.6s ${EASE} 2.7s both` }
                        : { transform: "translateY(-50%)" }
                    }
                  >
                    <span className="h-[1em]">4.6</span>
                    <span className="h-[1em]">4.7</span>
                  </span>
                </span>
                <Star className="size-6 fill-g-yellow text-g-yellow" />
              </p>
              <p className="mt-1 text-[0.75rem] font-semibold max-bp576:mt-0">▲ from 4.6</p>
            </div>
          </div>
        </Tile>

        {/* 4 · Not great → only you */}
        <Tile
          i={3}
          extra={
            <span className={chip}>
              <Lock aria-hidden className="size-3" strokeWidth={2.5} /> Private
            </span>
          }
          className="flex flex-col pb-5 max-bp1200:min-h-[15rem]"
        >
          <div
            aria-hidden
            key={`inbox-${inbox}-${live}`}
            className="relative z-10 mt-4 flex flex-1 gap-3 px-5 max-bp576:flex-col"
          >
            <div className="min-w-0 flex-1 bg-white p-4 text-ink shadow-[0_20px_34px_-24px_rgb(27_30_35/0.7)]">
              <p
                className="flex items-center gap-2 text-small font-semibold"
                style={play(live, `pop-in 0.5s ${EASE} 0.2s both`)}
              >
                <span className="grid size-6 place-items-center bg-g-red text-white">
                  <Bell className="size-3.5" strokeWidth={2.5} />
                </span>
                New private feedback
                <span className="ml-auto font-mono text-[0.75rem] font-normal text-muted">
                  Table 4
                </span>
              </p>
              <p className="mt-2 text-[0.875rem] leading-snug text-copy">
                <TypeText text="“We waited 20 minutes for the bill.”" delay={0.8} live={live} />
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <span className="relative size-8 shrink-0 overflow-hidden">
                  <Image
                    src={ownerPhoto}
                    alt=""
                    fill
                    sizes="80px"
                    quality={75}
                    className="scale-[2.2] object-cover object-[45%_22%]"
                  />
                </span>
                <span className="text-[0.75rem] text-muted">Fix it before it’s a review</span>
                <span
                  className="ml-auto bg-ink px-3 py-1 text-[0.75rem] font-semibold text-white"
                  style={play(live, "btn-press 0.5s ease-out 3.2s both")}
                >
                  Reply
                </span>
              </div>
            </div>
            <div className="flex w-[8.5rem] shrink-0 flex-col justify-center gap-2 bg-black/20 p-3 text-[0.8125rem] leading-snug font-semibold max-bp576:w-full max-bp576:flex-row max-bp576:items-center">
              <ShieldCheck className="size-6 shrink-0" />
              Google link still offered
            </div>
          </div>
        </Tile>
      </ol>

      {/* arrows on the gaps (desktop): scan → tap, then the split */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 max-bp1200:hidden">
        <span
          className={cn(badge, "text-ink")}
          style={{ left: "calc((100% - 2rem) * 4 / 13 + 0.5rem)", top: "50%" }}
        >
          <ArrowRight className={nudge} />
        </span>
        <span
          className={cn(badge, "text-success")}
          style={{ left: "calc((100% - 2rem) * 8 / 13 + 1.5rem)", top: "24%" }}
        >
          Great <ArrowRight className={nudge} />
        </span>
        <span
          className={cn(badge, "text-danger")}
          style={{ left: "calc((100% - 2rem) * 8 / 13 + 1.5rem)", top: "76%" }}
        >
          Not great <ArrowRight className={nudge} />
        </span>
      </div>
    </div>
  );
}
