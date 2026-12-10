import { Star, ThumbsDown, ThumbsUp } from "lucide-react";
import type { ReactNode } from "react";
import { qrMatrix, QR_SIZE } from "@/lib/qr";
import { cn } from "@/lib/utils";

/**
 * Phone mockup pieces for the "How it works" section: the phone frame, the customer's one-question
 * screen (mirrors the portal's QuestionPage) and a deterministic decorative QR glyph (also used by the
 * print studio). Example business: Corner Café, Table 4. Micro-animations are CSS keyframes
 * (globals.css) that replay each time a screen mounts.
 */

/* ---------- deterministic, decorative QR glyphs ---------- */
const N = QR_SIZE;
/** A few fixed patterns, so each touchpoint (table, counter, staff) can show its own unique code. */
const QRS = [7, 101, 409, 977].map((seed) => qrMatrix(seed));

export function QrGlyph({ className, seed = 0 }: { className?: string; seed?: number }) {
  const grid = QRS[seed % QRS.length];
  return (
    <svg viewBox={`0 0 ${N} ${N}`} aria-hidden className={className} shapeRendering="crispEdges">
      {grid.flatMap((row, r) =>
        row.map((on, c) =>
          on ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" /> : null,
        ),
      )}
    </svg>
  );
}

/* ---------- shared bits ---------- */
function BrandBar({ sub }: { sub: string }) {
  return (
    <div className="flex items-center gap-2.5 px-4 pt-3 pb-3">
      <span className="grid size-8 place-items-center bg-primary text-[0.75rem] font-bold text-white">
        CC
      </span>
      <div className="min-w-0">
        <p className="truncate text-[0.8125rem] font-semibold text-ink">Corner Café</p>
        <p className="truncate text-[0.75rem] text-muted">{sub}</p>
      </div>
    </div>
  );
}

/** Finger tap: a ring that appears, presses and ripples at `at` seconds. */
function Tap({ at, className }: { at: number; className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute z-10", className)}>
      <span
        className="block size-10 rounded-full border-2 border-white/90 bg-ink/25 shadow-[0_6px_20px_rgb(27_30_35/0.35)]"
        style={{ animation: `tap-press 1.1s ease-out ${at}s both` }}
      />
      <span
        className="absolute inset-0 rounded-full border-2 border-white"
        style={{ animation: `tap-ring 0.9s ease-out ${at + 0.35}s both` }}
      />
    </span>
  );
}

/* ---------- the one question (portal QuestionPage) ---------- */
/**
 * "How was your experience?" with Great / Not great. With `tap`, a finger taps `choice` (the animation
 * replays on every mount, so the parent re-keys it to loop).
 */
export function AskScreen({
  choice = "great",
  tap = false,
}: {
  choice?: "great" | "not";
  tap?: boolean;
}) {
  const press = { animation: "btn-press 0.5s ease-out 0.85s both" };
  return (
    <div className="flex h-full flex-col bg-white">
      <BrandBar sub="Table 4" />
      <div className="mx-3 flex flex-col items-center gap-2 bg-[linear-gradient(135deg,var(--color-g-blue-soft),var(--color-g-yellow-soft))] px-4 py-4 text-center">
        <p className="text-[0.8125rem] font-medium text-copy">Thanks for visiting Corner Café!</p>
        <span className="flex gap-1 text-g-yellow" aria-hidden>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="size-4 fill-current" />
          ))}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-5 pt-6 text-center">
        <p className="text-[1.25rem] leading-tight font-bold tracking-tight text-ink">
          How was your experience?
        </p>
        <div className="relative mt-6 space-y-3">
          <span
            className="flex h-14 items-center justify-center gap-2.5 bg-primary text-[1rem] font-semibold text-white shadow-[0_8px_20px_-10px_rgb(42_102_217/0.8)]"
            style={tap && choice === "great" ? press : undefined}
          >
            <ThumbsUp className="size-5" strokeWidth={2.2} /> Great
          </span>
          <span
            className="flex h-14 items-center justify-center gap-2.5 border-2 border-primary bg-white text-[1rem] font-semibold text-ink"
            style={tap && choice === "not" ? press : undefined}
          >
            <ThumbsDown className="size-5 text-muted" strokeWidth={2.2} /> Not great
          </span>
          {tap && (
            <Tap
              at={0.6}
              className={choice === "great" ? "top-2 left-[58%]" : "top-[4.75rem] left-[58%]"}
            />
          )}
        </div>
        <p className="mt-5 text-[0.75rem] font-medium text-muted">Takes less than a minute</p>
      </div>
    </div>
  );
}

/** Phone frame (dark bezel, notch, status bar) around a screen. */
export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-[2.75rem] bg-ink p-[0.55rem] shadow-[0_50px_100px_-30px_rgb(27_30_35/0.55),0_0_0_1px_rgb(255_255_255/0.08)_inset]",
        className,
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[2.25rem] bg-white">
        <div className="absolute inset-x-0 top-0 z-20 flex h-8 items-center justify-between px-6 text-[0.75rem] font-semibold text-ink mix-blend-difference [&>*]:text-white">
          <span>9:41</span>
          <span aria-hidden className="tracking-widest">
            •••
          </span>
        </div>
        <span
          aria-hidden
          className="absolute top-2 left-1/2 z-30 h-5 w-[34%] -translate-x-1/2 rounded-full bg-ink"
        />
        <div className="h-full pt-7">{children}</div>
      </div>
    </div>
  );
}
