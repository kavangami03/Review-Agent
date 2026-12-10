import { Eyebrow } from "@/components/ui/eyebrow";
import { Palette, Printer, QrCode, ShieldCheck } from "lucide-react";
import { StudioDemo } from "./studio-demo";
import { cn } from "@/lib/utils";

const FEATURES = [
  { Icon: QrCode, label: "One QR per spot", tile: "bg-g-blue text-white" },
  { Icon: Palette, label: "Brand colours", tile: "bg-g-red text-white" },
  { Icon: ShieldCheck, label: "Google-safe", tile: "bg-g-green text-white" },
  { Icon: Printer, label: "4 print formats", tile: "bg-g-yellow text-ink" },
];

/**
 * PRINT STUDIO (section 3). The portal's QR print studio: one QR per table, counter or team member, in
 * your colour, printed four ways, and every QR tracked. Centred header (headline + one row of feature
 * pills, no paragraph), then the layered product demo. Follows section 2 on the same background, so the
 * top padding is small: the gap comes from section 2's bottom padding.
 */
export function PrintStudio() {
  return (
    <section
      id="print-studio"
      aria-labelledby="print-title"
      className="relative isolate scroll-mt-24 overflow-x-clip pt-[clamp(1rem,2vw,2rem)] pb-[var(--spacing-section)]"
    >
      <div className="container-site">
        <header className="mx-auto max-w-[56rem] text-center">
          <Eyebrow icon={Printer} tone="red">
            Print studio
          </Eyebrow>
          <h2
            data-in="words"
            id="print-title"
            className="mt-4 font-display text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink"
          >
            Your QR, ready for{" "}
            <span className="relative isolate whitespace-nowrap">
              <span
                aria-hidden
                className="hl-scroll absolute -inset-x-[0.08em] top-[0.5em] bottom-[0.02em] -z-10 origin-left -rotate-[1.5deg] bg-g-blue/25"
              />
              every table.
            </span>
          </h2>
          <ul
            data-in="stagger"
            className="mt-6 flex flex-wrap justify-center gap-2 max-bp481:gap-1.5"
          >
            {FEATURES.map((f) => (
              <li
                key={f.label}
                className="flex items-center gap-2 border border-line bg-white py-1.5 pr-3.5 pl-1.5 text-small font-semibold text-ink shadow-[0_8px_20px_-14px_rgb(27_30_35/0.45)]"
              >
                <span aria-hidden className={cn("grid size-7 shrink-0 place-items-center", f.tile)}>
                  <f.Icon className="size-4" strokeWidth={2.25} />
                </span>
                {f.label}
              </li>
            ))}
          </ul>
        </header>

        <div data-in="window" className="mt-[clamp(2rem,3.5vw,3rem)]">
          <StudioDemo />
        </div>
      </div>
    </section>
  );
}
