import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The "A" mark: a solid geometric A with a five-point star in its counter, drawn on a 118 × 100 box
 * whose bottom edge sits on the text baseline. Blue A, yellow star (as in the brand GIF,
 * public/Review-Agent-Four-Colors.gif). The same paths draw the favicon (src/app/icon.svg).
 */
export const A_OUTLINE = "M0 100 L45 0 L73 0 L118 100 L94 100 L84 76 L34 76 L24 100 Z";
export const A_STAR =
  "M59 37 L62.6 47 L73.3 47.4 L64.9 53.9 L67.8 64.1 L59 58.2 L50.2 64.1 L53.1 53.9 L44.7 47.4 L55.4 47 Z";

export function LogoA({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 118 100" aria-hidden className={className}>
      <path d={`${A_OUTLINE} ${A_STAR}`} fillRule="evenodd" fill="var(--color-g-blue)" />
      <path d={A_STAR} fill="var(--color-g-yellow)" />
    </svg>
  );
}

/** Letter colours, exactly as in the brand GIF. */
const C = {
  red: "var(--color-g-red)",
  blue: "var(--color-g-blue)",
  yellow: "var(--color-g-yellow)",
  green: "var(--color-g-green)",
};
const REVIEW: [string, string][] = [
  ["R", C.red],
  ["e", C.blue],
  ["v", C.yellow],
  ["i", C.red],
  ["e", C.green],
  ["w", C.yellow],
];
const GENT: [string, string][] = [
  ["g", C.green],
  ["e", C.red],
  ["n", C.blue],
  ["t", C.green],
];

/**
 * One glyph with the liquid wave: a pale copy sits underneath, and the solid colour lives in a
 * clipping box that drains down and refills from the bottom on its turn (transform only: the box
 * slides down while the glyph inside counter-slides, so the glyph itself never moves). The box is
 * padded so descenders (g) are never clipped. Motion is off for reduced motion (see globals.css).
 */
function Glyph({ i, color, children }: { i: number; color: string; children: ReactNode }) {
  return (
    <span
      className="relative -mt-[0.12em] -mb-[0.28em] inline-block pt-[0.12em] pb-[0.28em]"
      style={{ "--logo-d": `${i * 0.32}s` } as CSSProperties}
    >
      <span className="opacity-25" style={{ color }}>
        {children}
      </span>
      {/* static clip: the sliding box never adds scrollable height to the page */}
      <span className="absolute -inset-x-[0.12em] inset-y-0 overflow-hidden">
        <span className="logo-fill absolute inset-0 overflow-hidden">
          <span
            className="logo-fill-in block px-[0.12em] pt-[0.12em] pb-[0.28em]"
            style={{ color }}
          >
            {children}
          </span>
        </span>
      </span>
    </span>
  );
}

/**
 * Review Agent wordmark (the brand GIF rebuilt in code, so it stays sharp at any size and weighs
 * nothing): "Review" + the blue star A + "gent", every letter in a Google colour, in Google Sans Flex
 * bold with tight tracking. A liquid wave drains and refills the letters one after another, once on
 * load and again on hover (add `logo-still` to switch it off). Scales with font-size (set it with a text-* class).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Review Agent"
      className={cn(
        "logo inline-flex items-baseline font-display leading-none font-bold tracking-[-0.045em] whitespace-nowrap",
        className,
      )}
    >
      <span aria-hidden className="inline-flex items-baseline">
        {REVIEW.map(([ch, color], i) => (
          <Glyph key={i} i={i} color={color}>
            {ch}
          </Glyph>
        ))}
      </span>
      <span
        aria-hidden
        className="relative ml-[0.24em] inline-block h-[0.72em] w-[0.85em] shrink-0 self-baseline"
        style={{ "--logo-d": `${REVIEW.length * 0.32}s` } as CSSProperties}
      >
        <LogoA className="absolute inset-0 h-full w-full opacity-25" />
        <span className="absolute inset-0 overflow-hidden">
          <span className="logo-fill absolute inset-0 overflow-hidden">
            <span className="logo-fill-in block h-full w-full">
              <LogoA className="h-full w-full" />
            </span>
          </span>
        </span>
      </span>
      <span aria-hidden className="-ml-[0.02em] inline-flex items-baseline">
        {GENT.map(([ch, color], i) => (
          <Glyph key={i} i={REVIEW.length + 1 + i} color={color}>
            {ch}
          </Glyph>
        ))}
      </span>
    </span>
  );
}
