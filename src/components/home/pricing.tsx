import { Tag } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PricingPlans } from "./pricing-plans";

/** PRICING (section 7). Centered headline, then the three plans with live headers. */
export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="relative isolate scroll-mt-24 overflow-x-clip section"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 -bottom-24 -z-10 bg-[radial-gradient(40%_46%_at_50%_55%,rgb(59_125_242/0.12),transparent_70%),radial-gradient(34%_40%_at_10%_80%,rgb(247_183_8/0.14),transparent_70%),radial-gradient(34%_40%_at_90%_80%,rgb(46_158_85/0.12),transparent_70%)] [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]"
      />
      <div className="container-site">
        <header className="mx-auto max-w-[56rem] text-center">
          <Eyebrow icon={Tag} tone="green">
            Pricing
          </Eyebrow>
          <h2
            data-in="words"
            id="pricing-title"
            className="mt-5 px-[0.12em] font-display text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink"
          >
            Pick a plan.{" "}
            <span className="relative isolate whitespace-nowrap">
              <span
                aria-hidden
                className="hl-scroll absolute -inset-x-[0.08em] top-[0.5em] bottom-[0.02em] -z-10 origin-left -rotate-[1.5deg] bg-g-blue/25"
              />
              Pay monthly.
            </span>
          </h2>
        </header>
        <div className="mx-auto mt-[clamp(1.75rem,3vw,2.75rem)] w-[min(100%,72rem)]">
          <PricingPlans />
        </div>
      </div>
    </section>
  );
}
