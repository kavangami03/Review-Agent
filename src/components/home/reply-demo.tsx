"use client";

import Image from "next/image";
import {
  Check,
  ExternalLink,
  Flag,
  MessageSquareReply,
  RefreshCw,
  Send,
  Sparkles,
  Star,
} from "lucide-react";
import ownerPhoto from "@/assets/images/home/home-owner-calls-back.jpg";
import { play, TypeText, useLive, useLoop } from "./live";
import { cn } from "@/lib/utils";

const EASE = "cubic-bezier(.16,1,.3,1)";
const STEP = 6500;

type Item = {
  name: string;
  init: string;
  avatar: string;
  stars: number;
  when: string;
  text: string;
} & ({ kind: "reply"; tone: string; reply: string } | { kind: "report"; reason: string });

/** The inbox works through these in order: good reviews get a reply, rule-breakers get reported. */
const ITEMS: Item[] = [
  {
    kind: "reply",
    name: "Sam K.",
    init: "SK",
    avatar: "bg-g-blue",
    stars: 5,
    when: "2 min ago",
    text: "Best flat white in town, and the staff remembered my name!",
    tone: "Friendly",
    reply: "Thanks so much, Sam! Your flat white will be waiting next time.",
  },
  {
    kind: "report",
    name: "promo_4471",
    init: "P4",
    avatar: "bg-ink",
    stars: 1,
    when: "18 min ago",
    text: "Get 50% off coffee at cheap-deals.example, click now!!",
    reason: "Spam link",
  },
  {
    kind: "reply",
    name: "Priya R.",
    init: "PR",
    avatar: "bg-g-green",
    stars: 4,
    when: "1 h ago",
    text: "Lovely brunch. A bit busy at noon, but worth the wait.",
    tone: "Helpful",
    reply: "Thank you, Priya! Weekdays before 11 are calmer if you fancy a quiet brunch.",
  },
  {
    kind: "report",
    name: "Deal Hunter",
    init: "DH",
    avatar: "bg-g-red",
    stars: 1,
    when: "3 h ago",
    text: "Coffee is meh. Bean Barn down the road is way better, go there!",
    reason: "Competitor promotion",
  },
  {
    kind: "reply",
    name: "Tom W.",
    init: "TW",
    avatar: "bg-g-yellow",
    stars: 5,
    when: "5 h ago",
    text: "Fast service and great pastries.",
    tone: "Short",
    reply: "Cheers, Tom! The croissants are baked fresh every morning.",
  },
];
const TONES = ["Friendly", "Helpful", "Short"];

function Stars({ n, size = "size-3.5" }: { n: number; size?: string }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(size, i < n ? "fill-star text-star" : "fill-line text-line")}
        />
      ))}
    </span>
  );
}

/** status chip for a row in the list */
function Status({ state, item }: { state: "done" | "active" | "todo"; item: Item }) {
  const report = item.kind === "report";
  if (state === "done")
    return report ? (
      <span className="bg-danger-soft px-1.5 py-0.5 text-[0.75rem] font-semibold text-danger">
        Reported
      </span>
    ) : (
      <span className="bg-success-soft px-1.5 py-0.5 text-[0.75rem] font-semibold text-success">
        Replied
      </span>
    );
  if (state === "active")
    return (
      <span className="bg-ink px-1.5 py-0.5 text-[0.75rem] font-semibold text-white">
        {report ? "Checking" : "Drafting"}
      </span>
    );
  return (
    <span className="bg-g-yellow-soft px-1.5 py-0.5 text-[0.75rem] font-semibold text-ink">
      {report ? "Flagged" : "Needs reply"}
    </span>
  );
}

const float = "bg-white shadow-[0_40px_70px_-30px_rgb(27_30_35/0.55)] ring-1 ring-black/5";

/**
 * Reply & protect as one live product scene: the Reviews inbox (Google reviews synced) works through
 * its list on its own. Good reviews get an AI reply in the chosen tone that types out and posts;
 * reviews that break Google's rules switch the pane to the Removal Center: reason chips, Google's
 * report form, "marked as reported, Google decides". Behind it, a split green / red slab; on top,
 * floating cards (the owner replying from their phone, auto-replies counted, the report stamp).
 * Loops while on screen; reduced motion shows the first review fully replied. ≤1399: cards stack
 * under the window; ≤767: the list collapses.
 */
export function ReplyDemo() {
  const [root, live] = useLive<HTMLDivElement>();
  const n = useLoop(STEP, live);
  const active = n % ITEMS.length;
  const item = ITEMS[active];
  const replied =
    12 +
    Math.floor(n / ITEMS.length) * 3 +
    ITEMS.slice(0, active).filter((i) => i.kind === "reply").length;
  const reported = item.kind === "report";

  return (
    <div ref={root} className="relative pb-16 max-bp1400:pb-0">
      {/* split slab: green (reply) | red (protect) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[30%] -bottom-10 left-1/2 -z-10 flex w-[100vw] -translate-x-1/2 -skew-y-3 overflow-hidden"
      >
        <span className="h-full flex-1 bg-g-green" />
        <span className="h-full flex-1 bg-g-red" />
        <span className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.3)_1.2px,transparent_1.5px)] bg-[size:22px_22px]" />
        <MessageSquareReply className="absolute top-[18%] left-[4%] size-44 text-white/20" />
        <Flag className="absolute right-[5%] bottom-[14%] size-36 text-white/20" />
      </div>

      {/* the Reviews inbox */}
      <div
        aria-hidden
        className="mx-auto w-[min(100%,66rem)] overflow-hidden bg-white shadow-[0_60px_120px_-50px_rgb(27_30_35/0.55)] ring-1 ring-black/5"
      >
        <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-3">
          <span className="flex gap-1.5">
            <span className="size-2.5 bg-g-red" />
            <span className="size-2.5 bg-g-yellow" />
            <span className="size-2.5 bg-g-green" />
          </span>
          <span className="text-[0.8125rem] text-muted">
            Reviews <span className="px-1">/</span>
            <span className="font-semibold text-ink">Google</span>
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-success">
            <RefreshCw className={cn("size-3.5", live && "animate-spin [animation-duration:3s]")} />
            Synced with Google
          </span>
        </div>

        <div className="grid h-[30rem] grid-cols-[21rem_minmax(0,1fr)] grid-rows-[minmax(0,1fr)] max-bp768:h-auto max-bp768:grid-cols-1 max-bp768:grid-rows-none">
          {/* list */}
          <div className="flex min-h-0 flex-col border-r border-line bg-surface-2 max-bp768:hidden">
            <div className="flex gap-1 border-b border-line p-2 text-[0.75rem] font-semibold">
              <span className="bg-white px-2.5 py-1.5 text-ink ring-1 ring-line">All · 312</span>
              <span className="px-2.5 py-1.5 text-copy">Needs reply</span>
              <span className="px-2.5 py-1.5 text-copy">1–3★</span>
            </div>
            <ul className="flex-1 space-y-1.5 overflow-hidden p-2">
              {ITEMS.map((it, i) => {
                const state = i < active ? "done" : i === active ? "active" : "todo";
                return (
                  <li
                    key={it.name}
                    className={cn(
                      "flex items-start gap-2.5 p-2.5 transition-[background-color,box-shadow] duration-500",
                      state === "active"
                        ? "bg-white shadow-[0_10px_24px_-16px_rgb(27_30_35/0.6)] ring-1 ring-ink"
                        : "",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center text-[0.75rem] font-bold text-white",
                        it.avatar,
                      )}
                    >
                      {it.init}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-[0.8125rem] font-semibold text-ink">
                          {it.name}
                        </span>
                        <Stars n={it.stars} size="size-3" />
                      </span>
                      <span className="mt-0.5 block truncate text-[0.75rem] text-muted">
                        {it.text}
                      </span>
                      <span className="mt-1.5 flex">
                        <Status state={state} item={it} />
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* detail */}
          <div
            key={`${n}-${live}`}
            className="flex min-w-0 flex-col p-6 max-bp768:min-h-[30rem] max-bp481:p-4"
          >
            <div className="flex items-start gap-3" style={play(live, `pop-in 0.5s ${EASE} both`)}>
              <span
                className={cn(
                  "grid size-11 shrink-0 place-items-center text-[0.875rem] font-bold text-white",
                  item.avatar,
                )}
              >
                {item.init}
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-[1rem] font-semibold text-ink">{item.name}</span>
                  <Stars n={item.stars} size="size-4" />
                  <span className="text-[0.75rem] text-muted">{item.when}</span>
                </p>
                <p className="mt-1.5 text-[1.0625rem] leading-snug text-ink">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>
            </div>

            {item.kind === "reply" ? (
              <div
                className="mt-5 flex flex-1 flex-col bg-g-green-soft p-4 ring-1 ring-g-green/30"
                style={play(live, `pop-in 0.5s ${EASE} 0.5s both`)}
              >
                <p className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-success">
                  <Sparkles className="size-4" /> AI reply · {item.tone} tone
                </p>
                <div className="mt-3 min-h-[5.5rem] bg-white p-3.5 text-[0.9375rem] leading-relaxed text-ink ring-1 ring-line">
                  <TypeText text={item.reply} delay={0.9} cps={34} live={live} />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {TONES.map((tn) => (
                    <span
                      key={tn}
                      className={cn(
                        "px-2.5 py-1.5 text-[0.75rem] font-semibold",
                        tn === item.tone
                          ? "bg-ink text-white"
                          : "bg-white text-copy ring-1 ring-line",
                      )}
                    >
                      {tn}
                    </span>
                  ))}
                  <span
                    className="ml-auto inline-flex items-center gap-1.5 bg-g-green px-3.5 py-2 text-[0.8125rem] font-semibold text-white"
                    style={play(live, "btn-press 0.4s ease-out 3.6s both")}
                  >
                    <Send className="size-3.5" /> Post reply
                  </span>
                </div>
                <p
                  className="mt-3 inline-flex w-fit items-center gap-1.5 bg-white px-2.5 py-1.5 text-[0.8125rem] font-semibold text-success ring-1 ring-g-green/30"
                  style={play(live, `pop-in 0.45s ${EASE} 4s both`)}
                >
                  <Check className="size-4" /> Posted on Google
                </p>
                <ul className="mt-auto grid grid-cols-3 gap-1.5 pt-3 max-bp576:grid-cols-1">
                  {["No discounts offered", "Uses their name", "Short and warm"].map((c, i) => (
                    <li
                      key={c}
                      className="flex items-center gap-1.5 bg-white px-2 py-1.5 text-[0.75rem] font-medium text-ink ring-1 ring-line"
                    >
                      <span
                        className="grid size-4 shrink-0 place-items-center bg-g-green text-white"
                        style={play(live, `pop-in 0.35s ${EASE} ${2.3 + i * 0.35}s both`)}
                      >
                        <Check className="size-3" />
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div
                className="mt-5 flex flex-1 flex-col bg-danger-soft p-4 ring-1 ring-g-red/30"
                style={play(live, `pop-in 0.5s ${EASE} 0.5s both`)}
              >
                <p className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-danger">
                  <Flag className="size-4" /> May break Google&rsquo;s review rules
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Spam link", "Competitor promotion", "Off-topic", "Conflict of interest"].map(
                    (r) => (
                      <span
                        key={r}
                        className={cn(
                          "px-2.5 py-1.5 text-[0.75rem] font-semibold",
                          r === item.reason
                            ? "bg-g-red text-white"
                            : "bg-white text-copy ring-1 ring-line",
                        )}
                        style={
                          r === item.reason
                            ? play(live, "btn-press 0.4s ease-out 1.1s both")
                            : undefined
                        }
                      >
                        {r}
                      </span>
                    ),
                  )}
                </div>
                <ul className="mt-3 space-y-2 bg-white p-3.5 ring-1 ring-line">
                  {["Reason picked", "Google's report form opened", "Marked as reported"].map(
                    (s, i) => (
                      <li key={s} className="flex items-center gap-2.5 text-[0.875rem] text-ink">
                        <span className="relative grid size-5 shrink-0 bg-surface-2">
                          <span
                            className="absolute inset-0 grid place-items-center bg-g-green text-white"
                            style={play(live, `pop-in 0.4s ${EASE} ${1.4 + i * 0.8}s both`)}
                          >
                            <Check className="size-3.5" />
                          </span>
                        </span>
                        {s}
                        {i === 1 && <ExternalLink className="size-3.5 text-muted" />}
                      </li>
                    ),
                  )}
                </ul>
                <p className="mt-auto pt-3 text-[0.8125rem] font-medium text-copy">
                  You report it.{" "}
                  <span className="font-semibold text-ink">Google makes the final call.</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===== floating cards (stack under the window below 1400) ===== */}
      <div
        aria-hidden
        className="max-bp1400:mt-10 max-bp1400:flex max-bp1400:flex-wrap max-bp1400:items-start max-bp1400:justify-center max-bp1400:gap-5"
      >
        {/* owner replying from their phone */}
        <figure
          data-in="fly-r"
          data-in-delay="0.8"
          className={cn(
            float,
            "absolute -top-6 -right-8 z-10 w-[13rem] rotate-3 p-2 pb-2.5 max-bp1400:static max-bp1400:rotate-[-2deg] max-bp390:w-full",
          )}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={ownerPhoto}
              alt=""
              fill
              sizes="240px"
              quality={75}
              className="object-cover object-[50%_35%]"
            />
          </div>
          <figcaption className="mt-2 px-1 text-[0.8125rem] font-semibold text-ink">
            Mia replies between orders
          </figcaption>
        </figure>

        {/* auto-replies counted */}
        <div
          data-in="fly-l"
          data-in-delay="1"
          className={cn(
            float,
            "absolute -bottom-2 -left-8 z-10 w-[14rem] -rotate-2 p-4 max-bp1400:static max-bp1400:rotate-1 max-bp390:w-full",
          )}
        >
          <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
            <span className="grid size-7 place-items-center bg-g-green text-white">
              <Sparkles className="size-4" />
            </span>
            Auto-replied this week
          </p>
          <p className="mt-2 flex items-end gap-2">
            <span
              key={replied}
              className="font-display text-[2.5rem] leading-none font-semibold tracking-[-0.03em] text-ink tabular-nums"
              style={play(live && n > 0, `roll-in 0.5s ${EASE} both`)}
            >
              {replied}
            </span>
            <span className="pb-1 text-[0.75rem] text-muted">4–5★ reviews, in your tone</span>
          </p>
        </div>

        {/* report stamp */}
        <div
          key={`stamp-${n}-${live}`}
          className={cn(
            float,
            "absolute -right-4 bottom-0 z-10 w-[14rem] rotate-2 p-4 max-bp1400:static max-bp1400:rotate-2 max-bp390:w-full",
          )}
          style={reported ? play(live, `pop-in 0.5s ${EASE} 3.4s both`) : undefined}
        >
          <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
            <span className="grid size-7 place-items-center bg-g-red text-white">
              <Flag className="size-4" />
            </span>
            Removal Center
          </p>
          <p className="mt-2 inline-block -rotate-3 border-2 border-g-red px-2 py-1 font-mono text-[0.8125rem] font-bold tracking-wider text-danger uppercase">
            Reported to Google
          </p>
        </div>
      </div>
    </div>
  );
}
