import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The "B" mark: the Google Sans Flex Bold B (outline taken from the font, 1297 × 1432 box = its
 * advance × cap height, bottom edge on the text baseline), with the upper counter open and the lower
 * bowl solid, carrying a yellow five-point star. Blue B, yellow star, as in the ReviewBoost brand GIF (docs/brand/ReviewBoost-logo.gif).
 * The same paths draw the favicon and app icons (src/app/icon.svg).
 */
export const B_OUTLINE =
  "M793 1432 L148 1432 L148 0 L759 0 Q940 0 1061 107 Q1182 214 1182 375 Q1182 489 1126 569 Q1070 649 978 689 L978 695 Q1091 727 1162 816.5 Q1233 906 1233 1028 Q1233 1198 1109 1315 Q985 1432 793 1432 Z M463 259 L463 597 L695 597 Q775 597 826 548 Q877 499 877 428 Q877 357 827.5 308 Q778 259 702 259 Z";
export const B_STAR =
  "M690 805 L741.8 948.7 L894.5 953.6 L773.8 1047.2 L816.4 1193.9 L690 1108.2 L563.6 1193.9 L606.2 1047.2 L485.5 953.6 L638.2 948.7 Z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1297 1432" aria-hidden className={className}>
      <path d={B_OUTLINE} fillRule="evenodd" fill="var(--color-g-blue)" />
      <path d={B_STAR} fill="var(--color-g-yellow)" />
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
/* "i" is the dotless ı: its dot is drawn separately so it can hop (see Dot). */
const REVIEW: [string, string][] = [
  ["R", C.red],
  ["e", C.blue],
  ["v", C.yellow],
  ["ı", C.red],
  ["e", C.green],
  ["w", C.yellow],
];
const OOST: [string, string][] = [
  ["o", C.green],
  ["o", C.red],
  ["s", C.blue],
  ["t", C.green],
];

/**
 * One glyph with the liquid wave: a pale copy sits underneath, and the solid colour lives in a
 * clipping box that drains down and refills from the bottom on its turn (transform only: the box
 * slides down while the glyph inside counter-slides, so the glyph itself never moves). The box is
 * padded so descenders are never clipped. Motion is off for reduced motion (see globals.css).
 */
function Glyph({
  i,
  color,
  children,
  extra,
}: {
  i: number;
  color: string;
  children: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <span
      className="relative -mt-[0.12em] -mb-[0.28em] inline-block pt-[0.12em] pb-[0.28em]"
      style={{ "--logo-d": `${i * 0.32}s` } as CSSProperties}
    >
      {extra}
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
 * The i's dot, measured from the font (centre 0.143em right of the glyph origin and 0.682em above the
 * baseline, 0.176em wide). A zero-size box sits on the baseline at the glyph origin, and the dot is
 * placed from it. It stays solid while the letters drain (as in the GIF) and hops once on load and on hover.
 */
function Dot({ color }: { color: string }) {
  return (
    <span aria-hidden className="relative inline-block h-0 w-0 align-baseline">
      <span
        className="logo-dot absolute bottom-[0.594em] left-[0.055em] block size-[0.176em] rounded-full"
        style={{ backgroundColor: color }}
      />
    </span>
  );
}

/**
 * ReviewBoost wordmark (the brand GIF rebuilt in code, so it stays sharp at any size and weighs
 * nothing): "Review" + "Boost", every letter in a Google colour, the B as the blue star mark, in Google
 * Sans Flex bold with slightly tight tracking. On load (and again on hover) the i's dot hops, then a liquid wave
 * drains and refills the letters one after another (add `logo-still` to switch the motion off).
 * Scales with font-size (set it with a text-* class).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="ReviewBoost"
      className={cn(
        "logo inline-flex items-baseline font-display leading-none font-bold tracking-[-0.01em] whitespace-nowrap",
        className,
      )}
    >
      <span aria-hidden className="inline-flex items-baseline">
        {REVIEW.map(([ch, color], i) => (
          <Glyph key={i} i={i} color={color} extra={ch === "ı" ? <Dot color={color} /> : null}>
            {ch}
          </Glyph>
        ))}
      </span>
      <span
        aria-hidden
        className="relative -mr-[0.01em] ml-[0.1em] inline-block h-[0.716em] w-[0.6485em] shrink-0 self-baseline"
        style={{ "--logo-d": `${REVIEW.length * 0.32}s` } as CSSProperties}
      >
        <LogoMark className="absolute inset-0 h-full w-full opacity-25" />
        <span className="absolute inset-0 overflow-hidden">
          <span className="logo-fill absolute inset-0 overflow-hidden">
            <span className="logo-fill-in block h-full w-full">
              <LogoMark className="h-full w-full" />
            </span>
          </span>
        </span>
      </span>
      <span aria-hidden className="inline-flex items-baseline">
        {OOST.map(([ch, color], i) => (
          <Glyph key={i} i={REVIEW.length + 1 + i} color={color}>
            {ch}
          </Glyph>
        ))}
      </span>
    </span>
  );
}
