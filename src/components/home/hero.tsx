"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArrowText } from "@/components/ui/arrow-text";
import { Button } from "@/components/ui/button";
import { AmbientBlobs } from "@/components/motion/ambient-blobs";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/lib/motion-queries";
import { demoHref } from "@/content/home";

const STAR = "m10 1.6 2.6 5.3 5.8.9-4.2 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.6 7.8l5.8-.9L10 1.6Z";
function Stars({ n = 5, className = "" }: { n?: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          aria-hidden
          className={`size-[1em] ${i < n ? "text-star" : "text-line-strong"}`}
        >
          <path d={STAR} fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

/** Business types in the hero marquee. Extra types beyond the original five: confirm before launch. */
const industries = [
  "Dentists",
  "Home services",
  "Restaurants",
  "Cafés",
  "Salons",
  "Clinics",
  "Plumbers",
  "Med spas",
  "Veterinarians",
  "Auto repair",
  "Physiotherapy",
  "Gyms",
];

const nav = [
  {
    label: "Inbox",
    n: "5",
    d: "M22 12h-6l-2 3h-4l-2-3H2M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z",
    on: true,
  },
  { label: "Review requests", n: "", d: "M22 2 11 13M22 2l-7 20-4-9-9-4z" },
  {
    label: "Recovery",
    n: "2",
    d: "M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  },
  { label: "Replies", n: "", d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" },
  {
    label: "Locations",
    n: "",
    d: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  },
];

const rows = [
  {
    who: "Sam K.",
    n: 5,
    text: "Gentle, on time and they explained everything first.",
    status: "Replied",
    tone: "ok",
  },
  {
    who: "Lee M.",
    n: 3,
    text: "Booking was easy, but the wait was long.",
    status: "Draft ready",
    tone: "draft",
    on: true,
  },
  {
    who: "Ana R.",
    n: 5,
    text: "Booked in a day, friendly team, zero pain.",
    status: "Draft ready",
    tone: "draft",
  },
  {
    who: "Dev P.",
    n: 5,
    text: "Fixed the boiler and called to check in after.",
    status: "Replied",
    tone: "ok",
  },
];

const feed = [
  {
    who: "Sam",
    what: "left a 5★ review",
    when: "2m",
    icon: "★",
    tone: "bg-warning-soft text-star",
  },
  {
    who: "Reply",
    what: "posted to Lee’s review",
    when: "4m",
    icon: "↩",
    tone: "bg-primary-soft text-primary-ink",
  },
  {
    who: "Jordan",
    what: "reported a problem · Mia notified",
    when: "9m",
    icon: "!",
    tone: "bg-danger-soft text-danger",
  },
  {
    who: "14 texts",
    what: "scheduled for today’s visits",
    when: "12m",
    icon: "✓",
    tone: "bg-success-soft text-success",
  },
  {
    who: "Ana",
    what: "left a 5★ review",
    when: "18m",
    icon: "★",
    tone: "bg-warning-soft text-star",
  },
];

const agent = [
  { k: "done", t: "Found 14 visits from today’s calendar" },
  { k: "done", t: "Scheduled 14 review texts, 2 h after each visit" },
  { k: "done", t: "Drafted 3 replies in your voice" },
  { k: "warn", t: "Jordan reported a problem → alert sent to Mia" },
];

/**
 * HERO / Framer-grade product hero (dark).
 * Calm left-aligned headline, then a large, real-looking Review Agent app: sidebar, review inbox with a reply
 * editor, and the AI agent panel streaming its work. Everything inside is labelled example data.
 * Motion: the window rises out of a soft 3D tilt; rows slide in; the agent's steps tick in one by one and the
 * reply types itself; scrolling flattens the tilt and scales the window up slightly.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      mm.add(mq.motion, () => {
        // first view in a tab: start as the intro sheet lifts (LogoLoader); repeat views: right away
        const delay = document.documentElement.dataset.intro === "seen" ? 0.1 : 1.25;
        const reply = q("[data-type]")[0] as HTMLElement;
        const full = reply.textContent ?? "";
        const typed = { n: 0 };
        gsap
          .timeline({ delay, defaults: { ease: "expo.out" } })
          // the headline is the LCP: it rises but is never hidden
          .from(q("[data-h1]"), { y: 24, duration: 1 })
          .from(q("[data-up]"), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.08)
          .fromTo(
            q("[data-window]"),
            { y: 90, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1.6 },
            0.25,
          )
          .from(q("[data-row]"), { x: -18, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.9)
          .from(q("[data-step]"), { y: 10, autoAlpha: 0, duration: 0.5, stagger: 0.35 }, 1.2)
          .fromTo(
            typed,
            { n: 0 },
            {
              n: full.length,
              duration: 2.2,
              ease: "none",
              onUpdate: () => void (reply.textContent = full.slice(0, Math.round(typed.n))),
            },
            2.6,
          )
          .from(q("[data-cta-glow]"), { autoAlpha: 0, duration: 0.6 }, 4.4);
        if (window.matchMedia(mq.desktop).matches)
          gsap.to(q("[data-window]"), {
            scale: 1.03,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: q("[data-window]")[0],
              start: "top 80%",
              end: "bottom 40%",
              scrub: 0.6,
            },
          });

        // live feed: rolls up one item at a time, forever; paused while off-screen
        const list = q("[data-feed]")[0] as HTMLElement | undefined;
        if (!list) return;
        const step = () => (list.children[0] as HTMLElement).offsetHeight + 8;
        const loop = gsap.timeline({ repeat: -1, delay: delay + 1.5 });
        for (let i = 0; i < feed.length; i++)
          loop.to(
            list,
            { y: () => -step() * (i + 1), duration: 0.7, ease: "power3.inOut" },
            i * 2.2 + 1.5,
          );
        loop.set(list, { y: 0 });
        const io = new IntersectionObserver(([e]) =>
          e.isIntersecting ? loop.resume() : loop.pause(),
        );
        io.observe(list);
        return () => io.disconnect();
      });
      // CSS loops (border beam, industries marquee) pause while the hero is off-screen
      const offscreen = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) delete el.dataset.offscreen;
        else el.dataset.offscreen = "";
      });
      offscreen.observe(el);
      return () => {
        offscreen.disconnect();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="group/hero relative isolate overflow-x-clip pt-[calc(var(--spacing-header)+2.25rem)]"
    >
      {/* continuously drifting colour fields (radial gradients moved by transform only; paused off-screen) */}
      <AmbientBlobs
        className="max-bp992:hidden"
        colors={[
          "rgb(59 125 242 / 0.22)",
          "rgb(229 72 58 / 0.10)",
          "rgb(247 183 8 / 0.16)",
          "rgb(46 158 85 / 0.12)",
        ]}
      />

      <div className="container-site">
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="mx-auto max-w-[56rem]">
            <h1
              data-h1
              id="hero-title"
              className="font-display text-[clamp(2.25rem,1.2rem+2.9vw,4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-ink"
            >
              More {/* yellow highlighter behind "5-star" */}
              <span className="relative isolate inline-block whitespace-nowrap">
                <span
                  aria-hidden
                  className="absolute -inset-x-[0.08em] top-[0.5em] bottom-[0.02em] -z-10 origin-left -rotate-[1.5deg] [animation:hl-in_0.9s_cubic-bezier(.16,1,.3,1)_2.1s_both] bg-g-yellow/50 motion-reduce:animate-none"
                />
                5-star
              </span>{" "}
              Google reviews.
              <br />
              Fewer {/* red hand-drawn line crossing out "bad days" */}
              <span className="relative inline-block whitespace-nowrap">
                bad days
                <svg
                  aria-hidden
                  viewBox="0 0 200 24"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute top-[0.38em] -left-[3%] h-[0.32em] w-[106%] overflow-visible text-g-red"
                >
                  <path
                    d="M3 15 C 45 8, 110 18, 197 7"
                    pathLength={1}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                    className="[animation:hl-draw_0.7s_cubic-bezier(.65,0,.35,1)_2.6s_both] [stroke-dasharray:1] motion-reduce:animate-none"
                  />
                </svg>
              </span>
              . On {/* "autopilot" in blue with a green swoosh underneath */}
              <span className="relative inline-block whitespace-nowrap text-primary">
                autopilot
                <svg
                  aria-hidden
                  viewBox="0 0 300 30"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-[0.16em] left-0 h-[0.26em] w-full overflow-visible text-g-green"
                >
                  <path
                    d="M4 20 C 80 6, 200 4, 296 16"
                    pathLength={1}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="[animation:hl-draw_0.8s_cubic-bezier(.65,0,.35,1)_3s_both] [stroke-dasharray:1] motion-reduce:animate-none"
                  />
                </svg>
              </span>
              .
            </h1>
            <p
              data-up
              className="mx-auto mt-5 max-w-[38rem] text-[1.125rem] leading-[1.55] text-copy"
            >
              It asks every customer for a review, catches unhappy ones before they post, and drafts
              a reply to every review in your voice.
            </p>
            <div data-up className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href={demoHref} arrow="right">
                Book a 15-minute demo
              </Button>
              <Button href="#how-it-works" variant="outline" arrow="down">
                See how it works
              </Button>
            </div>
          </div>
          {/* live activity feed (example) */}
          <div data-up className="hidden w-[min(24rem,100%)]">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-ink">
                <span aria-hidden className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping bg-g-green opacity-60" />
                  <span className="relative size-2 bg-g-green" />
                </span>
                Live activity
              </p>
              <span className="font-mono text-[0.75rem] text-muted uppercase">Example</span>
            </div>
            <div className="relative mt-3 h-[11.25rem] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
              <ul data-feed className="space-y-2">
                {[...feed, ...feed].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 bg-surface-2/60 px-3 py-2.5">
                    <span
                      aria-hidden
                      className={`grid size-7 shrink-0 place-items-center text-[0.75rem] font-bold ${f.tone}`}
                    >
                      {f.icon}
                    </span>
                    <p className="min-w-0 flex-1 truncate text-[0.8125rem] text-copy">
                      <span className="font-medium text-ink">{f.who}</span> {f.what}
                    </p>
                    <span className="shrink-0 text-[0.75rem] text-muted">{f.when}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="#policy"
              className="group mt-2 inline-flex min-h-11 items-center gap-2 text-[0.8125rem] text-copy hover:text-ink"
            >
              <span className="bg-primary-soft px-2 py-0.5 text-[0.75rem] font-semibold text-primary-ink">
                Policy-safe
              </span>
              Every customer asked, nobody filtered
              <ArrowRight
                aria-hidden
                strokeWidth={2.25}
                className="size-[1.1em] shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* the product */}
        <div className="relative mt-[clamp(2rem,3.5vw,3rem)]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[10%] -top-10 -z-10 h-64 bg-[radial-gradient(closest-side,rgb(59_125_242/0.16),transparent)]"
          />
          <div
            data-window
            className="relative origin-[50%_0%] overflow-hidden bg-line-strong p-[1.5px] shadow-[0_50px_100px_-40px_rgb(27_30_35/0.28)] max-bp992:shadow-[0_20px_50px_-30px_rgb(27_30_35/0.3)]"
          >
            {/* continuous border light: two short comets travel the edge (CSS motion path,
                tiny elements, so it stays cheap); only the 1.5px frame between them and the panel shows */}
            {[0, 1].map((k) => (
              <span
                key={k}
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 hidden h-[3px] w-[clamp(6rem,14%,11rem)] animate-border-comet bg-[linear-gradient(90deg,transparent,var(--comet-a)_40%,var(--comet-b))] [offset-anchor:center] [offset-path:inset(0)] [offset-rotate:auto] group-data-offscreen/hero:[animation-play-state:paused] supports-[offset-path:inset(0)]:block motion-reduce:hidden"
                style={
                  {
                    animationDelay: k ? "-4.5s" : "0s",
                    "--comet-a": k ? "var(--color-g-yellow)" : "var(--color-g-blue)",
                    "--comet-b": k ? "var(--color-g-green)" : "var(--color-g-red)",
                  } as CSSProperties
                }
              />
            ))}
            <div className="relative overflow-hidden bg-surface">
              {/* toolbar */}
              <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="size-2.5 bg-g-red" />
                  <span className="size-2.5 bg-g-yellow" />
                  <span className="size-2.5 bg-g-green" />
                </span>
                <span className="flex items-center gap-2 bg-surface-2 px-2.5 py-1 text-[0.8125rem] text-ink">
                  <span
                    aria-hidden
                    className="grid size-5 place-items-center bg-primary text-[0.75rem] font-bold text-white"
                  >
                    M
                  </span>
                  Maple Street Dental <span className="text-muted">▾</span>
                </span>
                <span className="text-[0.8125rem] text-muted max-bp768:hidden">
                  Media, PA · 1 location
                </span>
                <span className="ml-auto border border-line px-2.5 py-0.5 font-mono text-[0.75rem] text-muted uppercase">
                  Example data
                </span>
                <span className="bg-primary px-3 py-1.5 text-[0.8125rem] font-semibold text-white max-bp576:hidden">
                  Approve all
                </span>
              </div>

              <div className="grid grid-cols-[13rem_minmax(0,1fr)_20rem] max-bp1200:grid-cols-[minmax(0,1fr)_19rem] max-bp768:grid-cols-1">
                {/* sidebar */}
                <aside className="border-r border-line p-3 max-bp1200:hidden">
                  <p className="px-2 pb-2 font-mono text-[0.75rem] tracking-[0.08em] text-muted uppercase">
                    Workspace
                  </p>
                  {nav.map((i) => (
                    <div
                      key={i.label}
                      className={`flex items-center gap-2.5 px-2.5 py-2 text-[0.875rem] ${i.on ? "bg-surface-2 text-ink" : "text-copy"}`}
                    >
                      <Icon d={i.d} />
                      {i.label}
                      {i.n && (
                        <span
                          className={`ml-auto px-1.5 text-[0.75rem] ${i.on ? "bg-primary text-white" : "bg-surface-2 text-copy"}`}
                        >
                          {i.n}
                        </span>
                      )}
                    </div>
                  ))}
                  <div className="mt-5 border border-line p-3">
                    <p className="text-[0.75rem] text-muted">Google rating</p>
                    <p className="mt-1 flex items-baseline gap-2">
                      <span className="text-[1.75rem] leading-none font-semibold text-ink">
                        4.8
                      </span>
                      <Stars className="text-[0.75rem]" />
                    </p>
                    <p className="mt-2 text-[0.75rem] text-success">▲ 0.2 in 90 days</p>
                  </div>
                </aside>

                {/* inbox */}
                <div className="min-w-0 border-r border-line max-bp768:border-r-0">
                  <div className="flex items-center justify-between border-b border-line px-4 py-3">
                    <p className="text-[0.9375rem] font-semibold text-ink">Inbox</p>
                    <div className="flex gap-1.5 text-[0.75rem]">
                      <span className="bg-surface-2 px-2.5 py-1 text-ink">All</span>
                      <span className="px-2.5 py-1 text-muted">Needs reply</span>
                      <span className="px-2.5 py-1 text-muted max-bp576:hidden">Recovery</span>
                    </div>
                  </div>
                  {rows.map((r) => (
                    <div
                      key={r.who}
                      data-row
                      className={`border-b border-line px-4 py-3.5 ${r.on ? "bg-primary-soft/60" : ""}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="grid size-8 shrink-0 place-items-center bg-surface-2 text-[0.8125rem] font-semibold text-ink"
                        >
                          {r.who[0]}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="flex items-center gap-2 text-[0.875rem] font-medium text-ink">
                            {r.who} <Stars n={r.n} className="text-[0.75rem]" />
                          </p>
                          <p className="truncate text-[0.8125rem] text-copy">{r.text}</p>
                        </div>
                        <span
                          className={`shrink-0 px-2.5 py-1 text-[0.75rem] font-medium ${r.tone === "ok" ? "bg-success-soft text-success" : "bg-primary-soft text-primary-ink"}`}
                        >
                          {r.status}
                        </span>
                      </div>
                      {r.on && (
                        <div className="mt-3 ml-11 border border-line-strong bg-canvas p-3">
                          <p className="text-[0.75rem] text-muted">Reply drafted in your voice</p>
                          <p className="mt-1.5 min-h-[2.8em] text-[0.875rem] leading-snug text-ink">
                            <span data-type>
                              Thanks for the honest note, Lee. We&rsquo;re sorry about the wait and
                              have added an extra slot on busy mornings.
                            </span>
                            <span
                              aria-hidden
                              className="ml-0.5 inline-block h-[1em] w-px translate-y-[2px] animate-pulse bg-primary"
                            />
                          </p>
                          <div className="mt-3 flex gap-2 text-[0.75rem] font-semibold">
                            <span className="relative bg-primary px-3 py-1.5 whitespace-nowrap text-white max-bp375:px-2">
                              <span
                                data-cta-glow
                                aria-hidden
                                className="absolute inset-0 outline-2 outline-offset-4 outline-primary/40"
                              />
                              Approve &amp; post
                            </span>
                            <span className="border border-line-strong px-3 py-1.5 text-ink max-bp375:px-2">
                              Edit
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* agent */}
                <div className="flex min-w-0 flex-col p-4 max-bp768:border-t max-bp768:border-line">
                  <div className="flex items-center gap-2 text-[0.8125rem]">
                    <span className="bg-surface-2 px-2 py-1 font-medium text-ink">Agent</span>
                    <span className="px-1 text-muted">Activity</span>
                  </div>
                  <p className="mt-4 bg-surface-2 p-3 text-[0.875rem] leading-snug text-ink">
                    Ask everyone from today&rsquo;s appointments for a review, and draft replies for
                    anything new.
                  </p>
                  <p className="mt-4 font-mono text-[0.75rem] text-muted">Working · 6 s</p>
                  <ul className="mt-2 space-y-2.5">
                    {agent.map((a) => (
                      <li
                        key={a.t}
                        data-step
                        className="flex items-start gap-2.5 text-[0.8125rem] leading-snug text-copy"
                      >
                        <span
                          aria-hidden
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center text-[0.75rem] font-bold ${a.k === "done" ? "bg-success-soft text-success" : "bg-warning-soft text-star"}`}
                        >
                          {a.k === "done" ? "✓" : "!"}
                        </span>
                        <span>
                          <ArrowText>{a.t}</ArrowText>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <div className="flex items-center gap-2 border border-line-strong px-3 py-2.5 text-[0.8125rem] text-muted">
                      Ask the agent…
                      <span
                        aria-hidden
                        className="ml-auto grid size-6 place-items-center bg-surface-2 text-ink"
                      >
                        ↑
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* industries marquee: continuous left-to-right loop (CSS only), full-colour, edges fade */}
      <div data-up className="relative mt-[clamp(3rem,6vw,5rem)] overflow-hidden">
        <p className="sr-only">Built for {industries.join(", ")}.</p>
        <div
          aria-hidden
          className="flex w-max animate-marquee [animation-direction:reverse] group-data-offscreen/hero:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {industries.map((n) => (
                <li
                  key={n}
                  className="flex items-center gap-[clamp(1.25rem,2.5vw,2.5rem)] pr-[clamp(1.25rem,2.5vw,2.5rem)] font-display text-[clamp(1rem,0.8rem+0.8vw,1.5rem)] font-semibold tracking-[-0.02em] whitespace-nowrap text-ink"
                >
                  {n}
                  <svg viewBox="0 0 20 20" className="size-[0.7em] fill-current text-star">
                    <path d={STAR} />
                  </svg>
                </li>
              ))}
            </ul>
          ))}
        </div>
        {/* edge fades as plain overlays (cheaper to composite than a mask on a moving layer) */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[12%] bg-linear-to-r from-canvas to-transparent"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-[12%] bg-linear-to-l from-canvas to-transparent"
        />
      </div>
    </section>
  );
}
