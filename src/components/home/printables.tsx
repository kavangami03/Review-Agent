import type { CSSProperties } from "react";
import { Star } from "lucide-react";
import { QrGlyph } from "./phone-screens";
import { cn } from "@/lib/utils";

/**
 * The four print templates from the ReviewBoost print studio (portal: QrPrintPage): Tabletop Stand,
 * Table Sticker, Pocket Card and Receipt Strip. Drawn in code so the accent colour, the touchpoint label
 * and the headline update live. Colours arrive as --acc / --acc-fg (set by the studio).
 */
export type PrintProps = { label: string; headline: string; seed: number };

const fade = "transition-colors duration-500 ease-[var(--ease-out-expo)]";

function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("flex gap-0.5 text-g-yellow", className)} aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="size-[1em] fill-current" />
      ))}
    </span>
  );
}

function Logo() {
  return (
    <span className="grid size-7 shrink-0 place-items-center bg-white text-[0.75rem] font-bold text-ink">
      CC
    </span>
  );
}

/** Tabletop stand: a tall card on an acrylic foot. */
export function TabletopStand({ label, headline, seed }: PrintProps) {
  return (
    <div className="relative [perspective:1000px]">
      <div className="relative w-[12.5rem] [transform:rotateY(-14deg)_rotateX(4deg)] overflow-hidden bg-white shadow-[0_40px_60px_-28px_rgb(27_30_35/0.7)]">
        <div
          className={cn(
            "flex items-center gap-2 bg-[var(--acc)] px-3.5 py-3 text-[var(--acc-fg)]",
            fade,
          )}
        >
          <Logo />
          <span className="text-[0.8125rem] font-semibold">Corner Café</span>
        </div>
        <div className="px-4 pt-3.5 pb-4">
          <p className="text-[1.0625rem] leading-tight font-bold tracking-tight text-ink">
            {headline}
          </p>
          <div className="mt-3 border border-line p-2">
            <QrGlyph seed={seed} className="w-full fill-ink" />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[0.75rem] font-medium text-muted">Scan · 30 seconds</span>
            <Stars className="text-[0.75rem]" />
          </div>
        </div>
        <p
          className={cn(
            "bg-[var(--acc)] py-1.5 text-center text-[0.75rem] font-semibold text-[var(--acc-fg)]",
            fade,
          )}
        >
          {label}
        </p>
      </div>
      {/* acrylic foot */}
      <span
        aria-hidden
        className="mx-auto -mt-1 block h-5 w-[13.5rem] rounded-[50%] bg-[radial-gradient(closest-side,rgb(255_255_255/0.75),rgb(255_255_255/0.2)_70%,transparent)] shadow-[0_14px_20px_-10px_rgb(27_30_35/0.6)]"
      />
    </div>
  );
}

/** Round table sticker. */
export function TableSticker({ label, headline, seed }: PrintProps) {
  return (
    <div
      className={cn(
        "grid size-[11.5rem] place-items-center rounded-full bg-[var(--acc)] p-2.5 shadow-[0_24px_40px_-24px_rgb(27_30_35/0.6)]",
        fade,
      )}
    >
      <div className="flex size-full flex-col items-center justify-center rounded-full bg-white text-center">
        <p className="max-w-[8rem] text-[0.75rem] leading-tight font-bold text-ink">{headline}</p>
        <QrGlyph seed={seed} className="mt-1.5 size-[4.75rem] fill-ink" />
        <p className="mt-1.5 text-[0.75rem] font-semibold text-muted">{label}</p>
      </div>
    </div>
  );
}

/** Pocket card (business-card size). */
export function PocketCard({ label, headline, seed }: PrintProps) {
  return (
    <div className="flex h-[9.25rem] w-[16.5rem] overflow-hidden bg-white shadow-[0_24px_40px_-24px_rgb(27_30_35/0.6)]">
      <div
        className={cn(
          "flex w-[55%] flex-col justify-between bg-[var(--acc)] p-3.5 text-[var(--acc-fg)]",
          fade,
        )}
      >
        <Logo />
        <div>
          <p className="text-[0.9375rem] leading-tight font-bold">{headline}</p>
          <p className="mt-1 text-[0.75rem] font-medium opacity-90">Corner Café</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1.5 p-2.5">
        <QrGlyph seed={seed} className="size-[5.25rem] fill-ink" />
        <span className="text-[0.75rem] font-semibold text-muted">{label}</span>
      </div>
    </div>
  );
}

/** Receipt strip with a torn zig-zag bottom edge. */
export function ReceiptStrip({ label, headline, seed }: PrintProps) {
  const torn: CSSProperties = {
    WebkitMask:
      "linear-gradient(#000 0 0) top / 100% calc(100% - 9px) no-repeat, conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / 18px 9px repeat-x",
    mask: "linear-gradient(#000 0 0) top / 100% calc(100% - 9px) no-repeat, conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / 18px 9px repeat-x",
  };
  return (
    <div className="drop-shadow-[0_18px_22px_rgb(27_30_35/0.22)]">
      <div
        className="w-[11.75rem] bg-white px-4 pt-4 pb-6 font-mono text-[0.75rem] text-copy"
        style={torn}
      >
        <p className="text-center font-sans text-[0.875rem] font-bold text-ink">Corner Café</p>
        <p className="mt-0.5 text-center">{label} · 14:32</p>
        <div className="my-3 border-t border-dashed border-line-strong" />
        {[
          ["Flat white", "3.80"],
          ["Croissant", "3.20"],
        ].map(([a, b]) => (
          <p key={a} className="flex justify-between">
            <span>{a}</span>
            <span>{b}</span>
          </p>
        ))}
        <p className="mt-1 flex justify-between font-semibold text-ink">
          <span>Total</span>
          <span>7.00</span>
        </p>
        <div className="my-3 border-t border-dashed border-line-strong" />
        <p
          className={cn(
            "bg-[var(--acc)] px-2 py-1.5 text-center font-sans text-[0.75rem] leading-tight font-bold text-[var(--acc-fg)]",
            fade,
          )}
        >
          {headline}
        </p>
        <QrGlyph seed={seed} className="mx-auto mt-2.5 size-[5.5rem] fill-ink" />
        <p className="mt-1.5 text-center">Scan · 30 seconds</p>
      </div>
    </div>
  );
}
