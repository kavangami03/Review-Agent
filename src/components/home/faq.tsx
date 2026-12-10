import { MessageCircleQuestionMark } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FaqChat } from "./faq-chat";

/**
 * FAQ (section 8). Split header, then the FAQ as a live help chat: clickable questions on the left, a
 * chat window on the four-colour block on the right where each answer types out. A floating blue card
 * offers the demo. All Q&As are published as FAQPage data from page.tsx.
 */
export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate scroll-mt-24 overflow-x-clip section"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 -bottom-24 -z-10 bg-[radial-gradient(40%_46%_at_10%_55%,rgb(247_183_8/0.14),transparent_70%),radial-gradient(42%_48%_at_80%_45%,rgb(59_125_242/0.13),transparent_70%),radial-gradient(30%_36%_at_60%_95%,rgb(229_72_58/0.08),transparent_70%)] [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]"
      />
      <div className="container-site">
        <header className="mx-auto flex w-[min(100%,78rem)] items-end justify-between gap-x-12 gap-y-4 max-bp992:flex-col max-bp992:items-start">
          <div className="max-w-[46rem]">
            <Eyebrow icon={MessageCircleQuestionMark} tone="red">
              FAQ
            </Eyebrow>
            <h2
              data-in="words"
              id="faq-title"
              className="mt-5 pr-[0.12em] font-display text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink"
            >
              Ask us{" "}
              <span className="relative isolate whitespace-nowrap">
                <span
                  aria-hidden
                  className="hl-scroll absolute -inset-x-[0.08em] top-[0.5em] bottom-[0.02em] -z-10 origin-left -rotate-[1.5deg] bg-g-yellow/50"
                />
                anything.
              </span>
            </h2>
          </div>
          <p
            data-in="up"
            data-in-delay="0.5"
            className="max-w-[25rem] pb-1 text-[1.0625rem] leading-[1.55] text-copy"
          >
            Pick a question, or just watch. The answers are short.
          </p>
        </header>
        <div className="mx-auto mt-[clamp(1.75rem,3vw,2.75rem)] w-[min(100%,78rem)]">
          <FaqChat />
        </div>
      </div>
    </section>
  );
}
