import { ChartColumn } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { DashboardDemo } from "./dashboard-demo";

/**
 * DASHBOARD (section 4). Split header (headline left, one line right), then the owner's dashboard as a
 * live product window sitting on the four-colour block: scans, Google clicks, conversion and private
 * feedback ticking up, the activity chart, the star breakdown and QR codes ranked live. Sized so the
 * headline and the window fit one screen.
 */
export function Dashboard() {
  return (
    <section
      id="dashboard"
      aria-labelledby="dash-title"
      className="relative isolate scroll-mt-24 overflow-x-clip section"
    >
      {/* soft colour wash, masked at both ends so it melts into the sections around it */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 -bottom-24 -z-10 bg-[radial-gradient(40%_45%_at_88%_30%,rgb(59_125_242/0.14),transparent_70%),radial-gradient(38%_44%_at_8%_70%,rgb(46_158_85/0.13),transparent_70%),radial-gradient(36%_40%_at_60%_92%,rgb(247_183_8/0.14),transparent_70%),radial-gradient(30%_36%_at_30%_18%,rgb(229_72_58/0.08),transparent_70%)] [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]"
      />
      <div className="container-site">
        <header className="mx-auto flex w-[min(100%,78rem)] items-end justify-between gap-x-12 gap-y-4 max-bp992:flex-col max-bp992:items-start">
          <div className="max-w-[46rem]">
            <Eyebrow icon={ChartColumn} tone="green">
              Dashboard
            </Eyebrow>
            <h2
              data-in="words"
              id="dash-title"
              className="mt-5 pr-[0.12em] font-display text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink"
            >
              Every scan and star,{" "}
              <span className="relative isolate whitespace-nowrap">
                <span
                  aria-hidden
                  className="hl-scroll absolute -inset-x-[0.08em] top-[0.5em] bottom-[0.02em] -z-10 origin-left -rotate-[1.5deg] bg-g-green/30"
                />
                counted live.
              </span>
            </h2>
          </div>
          <p
            data-in="up"
            data-in-delay="0.5"
            className="max-w-[25rem] pb-1 text-[1.0625rem] leading-[1.55] text-copy"
          >
            See which QR code earns reviews and which one needs moving, before it costs you.
          </p>
        </header>
        <div
          data-in="window"
          className="mx-auto mt-[clamp(1.75rem,3vw,2.75rem)] w-[min(100%,78rem)]"
        >
          <DashboardDemo />
        </div>
      </div>
    </section>
  );
}
