import { MessageSquareReply } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ReplyDemo } from "./reply-demo";

/**
 * REPLY & PROTECT (section 5). Centered one-line headline, then two live colour panels: AI replies to
 * Google reviews in your tone (auto-reply for 4–5★), and reporting reviews that break Google's rules
 * through the Removal Center (Google decides). Sized so headline + panels fit one screen.
 */
export function ReplyProtect() {
  return (
    <section
      id="reply"
      aria-labelledby="reply-title"
      className="relative isolate scroll-mt-24 overflow-x-clip section"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 -bottom-24 -z-10 bg-[radial-gradient(40%_46%_at_12%_40%,rgb(46_158_85/0.14),transparent_70%),radial-gradient(40%_46%_at_88%_45%,rgb(229_72_58/0.12),transparent_70%),radial-gradient(34%_40%_at_50%_92%,rgb(59_125_242/0.10),transparent_70%)] [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]"
      />
      <div className="container-site">
        <header className="mx-auto max-w-[60rem] text-center">
          <Eyebrow icon={MessageSquareReply} tone="yellow">
            Reply &amp; protect
          </Eyebrow>
          <h2
            data-in="words"
            id="reply-title"
            className="mt-5 font-display text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink"
          >
            Reply in seconds.{" "}
            <span className="relative isolate whitespace-nowrap">
              <span
                aria-hidden
                className="hl-scroll absolute -inset-x-[0.08em] top-[0.5em] bottom-[0.02em] -z-10 origin-left -rotate-[1.5deg] bg-g-red/25"
              />
              Report the fakes.
            </span>
          </h2>
        </header>
        <div
          data-in="window"
          className="mx-auto mt-[clamp(1.75rem,3vw,2.75rem)] w-[min(100%,78rem)]"
        >
          <ReplyDemo />
          <p className="sr-only">
            Example: the Reviews inbox, synced with Google, drafts a reply in your tone for each
            good review and posts it, replies automatically to 4- and 5-star reviews, and helps you
            report reviews that break Google&rsquo;s rules, such as spam links or competitor
            promotion. Google makes the final decision on every report.
          </p>
        </div>
      </div>
    </section>
  );
}
