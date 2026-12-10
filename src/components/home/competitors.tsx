import { MapPin } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CompetitorDemo } from "./competitor-demo";

/**
 * COMPETITORS (section 6). Split header, then the live competitor board: paste a Google Maps link,
 * the competitor's scorecard appears next to yours. Sized so headline + board fit one screen.
 */
export function Competitors() {
  return (
    <section
      id="competitors"
      aria-labelledby="comp-title"
      className="relative isolate scroll-mt-24 overflow-x-clip section"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 -bottom-24 -z-10 bg-[radial-gradient(42%_46%_at_14%_62%,rgb(59_125_242/0.15),transparent_70%),radial-gradient(38%_44%_at_86%_30%,rgb(247_183_8/0.16),transparent_70%),radial-gradient(34%_40%_at_70%_90%,rgb(46_158_85/0.10),transparent_70%)] [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]"
      />
      <div className="container-site">
        <header className="mx-auto flex w-[min(100%,78rem)] items-end justify-between gap-x-12 gap-y-4 max-bp992:flex-col max-bp992:items-start">
          <div className="max-w-[46rem]">
            <Eyebrow icon={MapPin} tone="blue">
              Competitors
            </Eyebrow>
            <h2
              data-in="words"
              id="comp-title"
              className="mt-5 pr-[0.12em] font-display text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink"
            >
              See how you stack up{" "}
              <span className="relative isolate whitespace-nowrap">
                <span
                  aria-hidden
                  className="hl-scroll absolute -inset-x-[0.08em] top-[0.5em] bottom-[0.02em] -z-10 origin-left -rotate-[1.5deg] bg-g-yellow/50"
                />
                next door.
              </span>
            </h2>
          </div>
          <p
            data-in="up"
            data-in-delay="0.5"
            className="max-w-[25rem] pb-1 text-[1.0625rem] leading-[1.55] text-copy"
          >
            Paste a competitor&rsquo;s Google Maps link. See their rating, their reviews and what
            customers complain about.
          </p>
        </header>
        <div
          data-in="window"
          className="mx-auto mt-[clamp(1.75rem,3vw,2.75rem)] w-[min(100%,78rem)]"
        >
          <CompetitorDemo />
          <p className="sr-only">
            Example: paste a competitor&rsquo;s Google Maps link and they appear on your map. Corner
            Café leads nearby at 4.8 stars, ahead of Brew Lab (4.5), Bean Barn (4.3) and Daily Grind
            (4.1). For each competitor you see their rating, review count, the mood of their last 10
            reviews and the words their customers use most, such as slow service or cold coffee.
          </p>
        </div>
      </div>
    </section>
  );
}
