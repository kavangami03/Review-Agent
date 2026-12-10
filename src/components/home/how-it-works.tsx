import { QrCode } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FlowDemo } from "./flow-demo";

/**
 * HOW IT WORKS (section 2). A one-line headline and four colour tiles that show the whole customer
 * flow at once: scan the QR → tap Great or Not great → happy customers go to Google, unhappy ones reach
 * the owner privately (the Google link is still offered). Sized so headline + tiles fit one screen.
 */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative isolate scroll-mt-24 overflow-x-clip section"
    >
      {/* soft four-colour wash; masked at both ends so it melts into the sections around it */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 -bottom-24 -z-10 bg-[radial-gradient(42%_50%_at_10%_35%,rgb(59_125_242/0.17),transparent_70%),radial-gradient(38%_46%_at_90%_28%,rgb(46_158_85/0.15),transparent_70%),radial-gradient(40%_46%_at_84%_82%,rgb(229_72_58/0.12),transparent_70%),radial-gradient(44%_50%_at_22%_88%,rgb(247_183_8/0.18),transparent_70%),radial-gradient(35%_35%_at_50%_15%,rgb(247_183_8/0.10),transparent_70%)] [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]"
      />
      <div className="container-site">
        <header className="mx-auto max-w-[72rem] text-center">
          <Eyebrow icon={QrCode} tone="blue">
            How it works
          </Eyebrow>
          <h2
            data-in="words"
            id="how-title"
            className="mt-5 font-display text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink"
          >
            From a quick scan to a{" "}
            <span className="relative isolate whitespace-nowrap">
              <span
                aria-hidden
                className="hl-scroll absolute -inset-x-[0.08em] top-[0.5em] bottom-[0.02em] -z-10 origin-left -rotate-[1.5deg] bg-g-yellow/50"
              />
              5-star review.
            </span>
          </h2>
        </header>
        <div data-in="window" className="mt-[clamp(1.75rem,3vw,2.75rem)]">
          <FlowDemo />
        </div>
      </div>
    </section>
  );
}
