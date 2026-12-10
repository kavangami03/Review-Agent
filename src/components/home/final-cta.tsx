import { Button } from "@/components/ui/button";
import { demoHref } from "@/content/home";
import { FinalCtaScene } from "./final-cta-scene";

/**
 * FINAL CTA (section 9). A blue poster on the four-colour block. Left: one-line headline and the two
 * buttons. Right: a live scene that breaks out of the poster's top edge (printed QR card, the Google
 * rating climbing to 4.8, new 5★ review notifications stacking in, a round "No app needed" sticker).
 */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-x-clip section">
      <div className="container-site">
        <div data-in="window" className="relative mx-auto mt-16 w-[min(100%,78rem)] max-bp992:mt-0">
          <span
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 bg-[linear-gradient(90deg,var(--color-g-blue)_0_25%,var(--color-g-red)_25%_50%,var(--color-g-yellow)_50%_75%,var(--color-g-green)_75%)] max-bp768:translate-x-2 max-bp768:translate-y-2"
          />
          <div className="relative isolate grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-12 gap-y-12 bg-g-blue px-[clamp(1.5rem,4vw,4.5rem)] py-[clamp(2.5rem,4.5vw,4.5rem)] text-white max-bp992:grid-cols-1">
            <span
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.22)_1px,transparent_1.3px)] bg-[size:18px_18px]"
            />
            <div>
              <p className="inline-flex items-center gap-2 bg-black/20 px-3 py-1.5 font-mono text-[0.8125rem] font-bold tracking-[0.12em] uppercase">
                <span aria-hidden className="size-2 bg-g-yellow" />
                Start this week
              </p>
              <h2
                data-in="words"
                id="cta-title"
                className="mt-5 max-w-[15ch] font-display text-[clamp(2.25rem,1.4rem+2.8vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-white"
              >
                Put a QR on the table. Watch the stars add up.
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={demoHref} variant="secondary" size="lg" arrow="right">
                  Book a 15-minute demo
                </Button>
                <Button href="#pricing" variant="outline" size="lg" arrow="down">
                  See pricing
                </Button>
              </div>
            </div>
            <div
              data-in="drop"
              data-in-delay="0.9"
              className="mr-4 max-bp992:mr-0 max-bp992:justify-self-center max-bp576:w-full"
            >
              <FinalCtaScene />
            </div>
            <p className="sr-only">
              Example: as customers scan the table QR code, new 5-star Google reviews arrive and the
              rating climbs from 4.2 to 4.8.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
