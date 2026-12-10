import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Text with arrows: writes "Great → Google" using the site's arrow icon (the same lucide ArrowRight the
 * buttons use) instead of the "→" glyph, which renders thin and uneven across fonts. Screen readers hear
 * "to" in place of the arrow.
 */
export function ArrowText({ children, className }: { children: string; className?: string }) {
  return children.split("→").map((part, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <>
          <ArrowRight
            aria-hidden
            strokeWidth={2.25}
            className={cn("inline-block size-[0.95em] shrink-0 align-[-0.12em]", className)}
          />
          <span className="sr-only">to</span>
        </>
      )}
      {part}
    </Fragment>
  ));
}
