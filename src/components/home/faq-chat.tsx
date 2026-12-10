"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Plus } from "lucide-react";
import { LogoA } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { faq } from "@/content/faq";
import { demoHref } from "@/content/home";
import { play, TypeText, useLive, useLoop } from "./live";
import { cn } from "@/lib/utils";

const EASE = "cubic-bezier(.16,1,.3,1)";
const NUM = ["bg-g-blue", "bg-g-red", "bg-g-yellow", "bg-g-green"];
const EDGE = ["border-g-blue", "border-g-red", "border-g-yellow", "border-g-green"];
const STEP = 9000;
const THINK = 1100;

/** The help agent's avatar: the brand's blue star A on a white tile. */
function Mark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 place-items-center bg-white ring-1 ring-line", className)}
    >
      <LogoA className="w-[68%]" />
    </span>
  );
}

/** Typing dots for a beat, then the answer types out. Re-keyed per question so it starts fresh. */
function Reply({ text, edge, live }: { text: string; edge: string; live: boolean }) {
  const [thinking, setThinking] = useState(live);
  useEffect(() => {
    if (!thinking) return;
    const t = setTimeout(() => setThinking(false), THINK);
    return () => clearTimeout(t);
  }, [thinking]);
  if (thinking)
    return (
      <span className="flex gap-1 bg-white px-3.5 py-3 ring-1 ring-line">
        {[0, 1, 2].map((d) => (
          <span
            key={d}
            className="size-1.5 rounded-full bg-muted"
            style={{ animation: `bob 0.9s ease-in-out ${d * 0.15}s infinite` }}
          />
        ))}
      </span>
    );
  return (
    <p
      className={cn(
        "max-w-[88%] border-l-4 bg-white px-3.5 py-2.5 text-[0.9375rem] leading-relaxed text-ink shadow-[0_14px_28px_-20px_rgb(27_30_35/0.6)] ring-1 ring-line",
        edge,
      )}
      style={play(live, `pop-in 0.35s ${EASE} both`)}
    >
      <TypeText text={text} cps={70} live={live} />
    </p>
  );
}

/**
 * FAQ as a live help chat. The question list (real buttons) sits beside a chat window: the selected
 * question is "asked" as a customer bubble, typing dots show, then the answer types out. It plays
 * through the questions on its own while on screen; clicking one takes over. Screen readers get each
 * answer once through a polite live region (the typed copy is hidden from them). Reduced motion shows
 * the answer at once. All Q&As are also published as FAQPage data on the page.
 */
export function FaqChat() {
  const [root, live] = useLive<HTMLDivElement>();
  const [pick, setPick] = useState<number | null>(null);
  const n = useLoop(STEP, live && pick === null);
  const sel = pick ?? (live ? n % faq.length : 0);
  const prev = (sel + faq.length - 1) % faq.length;

  const item = faq[sel];
  const k = `${sel}-${n}-${live}`;

  return (
    <div
      ref={root}
      className="grid grid-cols-[minmax(0,27rem)_minmax(0,1fr)] gap-x-14 gap-y-8 max-bp1024:grid-cols-1"
    >
      {/* questions */}
      <div className="self-center max-bp1024:order-2">
        <ul data-in="stagger" className="space-y-1.5" aria-label="Questions">
          {faq.map((f, i) => (
            <li key={f.q}>
              <button
                type="button"
                aria-pressed={i === sel}
                onClick={() => setPick(i)}
                className={cn(
                  "group flex min-h-12 w-full items-center gap-3 px-3 py-2 text-left transition-[background-color,box-shadow] duration-300",
                  i === sel
                    ? "bg-white shadow-[0_18px_36px_-22px_rgb(27_30_35/0.55)] ring-1 ring-ink"
                    : "hover:bg-white/70",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "grid size-7 shrink-0 place-items-center font-mono text-[0.75rem] font-bold text-white transition-transform duration-300",
                    NUM[i % NUM.length],
                    i % NUM.length === 2 && "text-ink",
                    i === sel && "scale-110",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-[1rem] leading-snug font-semibold text-ink">
                  {f.q}
                </span>
                <Plus
                  aria-hidden
                  className={cn(
                    "size-4 shrink-0 text-ink transition-transform duration-300",
                    i === sel && "rotate-45",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
        {/* still unsure: under the questions */}
        <div className="relative isolate mt-5 flex items-center justify-between gap-x-6 gap-y-3 overflow-hidden bg-g-blue px-5 py-4 text-white max-bp390:flex-col max-bp390:items-start">
          <span
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.22)_1px,transparent_1.3px)] bg-[size:16px_16px]"
          />
          <div>
            <p className="font-display text-[1.25rem] leading-tight font-semibold">Still unsure?</p>
            <p className="mt-1 text-[0.9375rem] text-white/90 max-bp576:text-[1rem]">
              See it on your business in 15 minutes.
            </p>
          </div>
          <Button href={demoHref} variant="secondary" size="sm" arrow="right" className="shrink-0">
            Book a demo
          </Button>
        </div>
      </div>

      {/* chat window */}
      <div className="relative max-bp1024:order-1">
        <div data-in="window" className="relative">
          <span
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 bg-[linear-gradient(90deg,var(--color-g-blue)_0_25%,var(--color-g-red)_25%_50%,var(--color-g-yellow)_50%_75%,var(--color-g-green)_75%)] max-bp768:translate-x-2 max-bp768:translate-y-2"
          />
          <div className="relative flex flex-col bg-canvas shadow-[0_50px_100px_-50px_rgb(27_30_35/0.6)] ring-1 ring-black/10">
            {/* bar */}
            <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
              <Mark className="size-8" />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.9375rem] font-semibold text-ink">
                  Review Agent help
                </span>
                <span className="flex items-center gap-1.5 text-[0.75rem] text-muted">
                  <span className="size-2 rounded-full bg-success" /> Online
                </span>
              </span>
            </div>

            {/* messages */}
            <div
              aria-hidden
              className="flex h-[25rem] flex-col justify-end gap-3 overflow-hidden bg-surface-2/60 px-5 py-5 max-bp576:h-[27rem] max-bp576:px-4"
            >
              {/* previous exchange, faded */}
              <div className="flex flex-col gap-3 opacity-40">
                <p className="max-w-[80%] self-end bg-ink px-3.5 py-2 text-[0.875rem] font-medium text-white">
                  {faq[prev].q}
                </p>
                <p className="max-w-[86%] bg-white px-3.5 py-2 text-[0.875rem] text-copy ring-1 ring-line">
                  <span className="line-clamp-2">{faq[prev].a}</span>
                </p>
              </div>

              <p
                key={`q-${k}`}
                className="max-w-[80%] self-end bg-ink px-3.5 py-2 text-[0.9375rem] font-medium text-white"
                style={play(live, `pop-in 0.4s ${EASE} both`)}
              >
                {item.q}
              </p>

              <div className="flex items-end gap-2.5">
                <Mark className="size-6" />
                <Reply key={`a-${k}`} text={item.a} edge={EDGE[sel % EDGE.length]} live={live} />
              </div>
            </div>

            {/* composer */}
            <div aria-hidden className="flex items-center gap-2 border-t border-line p-3">
              <span className="flex-1 px-2 text-[0.9375rem] text-muted">Ask a question…</span>
              <span className="grid size-10 place-items-center bg-g-blue text-white">
                <ArrowUp className="size-4" />
              </span>
            </div>
          </div>
        </div>

        {/* the answer for screen readers, announced once */}
        <p className="sr-only" aria-live="polite">
          {item.q} {item.a}
        </p>
      </div>
    </div>
  );
}
