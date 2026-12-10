import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Face colour + the colour of the offset block behind it (always a different Google colour). */
const TONE = {
  blue: { face: "bg-g-blue text-white", block: "bg-g-yellow" },
  red: { face: "bg-g-red text-white", block: "bg-g-blue" },
  yellow: { face: "bg-g-yellow text-ink", block: "bg-g-green" },
  green: { face: "bg-g-green text-white", block: "bg-g-red" },
} as const;

/**
 * Section eyebrow as a bold colour tag: icon + label (sentence case) on a solid Google colour, sitting
 * on an offset block of a second colour, the same device as the buttons. Square, no numbering.
 * `data-in="tag"` lets the section entrance slide it in.
 */
export function Eyebrow({
  icon: Icon,
  tone = "blue",
  children,
  className,
}: {
  icon: LucideIcon;
  tone?: keyof typeof TONE;
  children: ReactNode;
  className?: string;
}) {
  const t = TONE[tone];
  return (
    <p data-in="tag" className={cn("relative isolate inline-flex align-top", className)}>
      <span
        aria-hidden
        className={cn("absolute inset-0 -z-10 translate-x-1 translate-y-1", t.block)}
      />
      <span
        className={cn(
          "inline-flex items-center gap-2 px-3.5 py-2 text-[0.9375rem] leading-none font-semibold tracking-[-0.005em] max-bp576:text-[1rem]",
          t.face,
        )}
      >
        <Icon aria-hidden className="size-4 shrink-0" strokeWidth={2.25} />
        {children}
      </span>
    </p>
  );
}
