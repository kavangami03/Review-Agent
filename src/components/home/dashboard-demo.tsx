"use client";

import type { LucideIcon } from "lucide-react";
import {
  ChevronDown,
  Inbox,
  LayoutDashboard,
  Lightbulb,
  MapPin,
  MousePointerClick,
  Percent,
  Printer,
  QrCode,
  ScanLine,
  Settings,
  ShieldCheck,
  Star,
} from "lucide-react";
import { QrGlyph } from "./phone-screens";
import { play, TypeText, useLive, useLoop } from "./live";
import { cn } from "@/lib/utils";

const EASE = "cubic-bezier(.16,1,.3,1)";
/** One "event" (a scan somewhere in the café) every 1.8 s while the dashboard is on screen. */
const TICK = 1800;

/* ---------- example data (Corner Café, last 14 days) ---------- */
const SPOTS = [
  { name: "Table 4", kind: "Table", base: 395, seed: 0, tone: "text-g-blue" },
  { name: "Front counter", kind: "Counter", base: 392, seed: 1, tone: "text-g-green" },
  { name: "Mia · barista", kind: "Employee", base: 394, seed: 2, tone: "text-g-red" },
  { name: "Window seat", kind: "Table", base: 103, seed: 3, tone: "text-g-yellow", weak: true },
];
/** Where each new scan lands (in bursts, so the leaderboard keeps reshuffling). */
const SEQ = [2, 2, 0, 2, 2, 1, 0, 0, 1, 0, 0, 2, 1, 1, 0, 1, 1, 3];
const scansAt = (spot: number, t: number) => {
  const per = SEQ.filter((s) => s === spot).length;
  let n = Math.floor(t / SEQ.length) * per;
  for (let i = 0; i < t % SEQ.length; i++) if (SEQ[i] === spot) n += 1;
  return SPOTS[spot].base + n;
};
/** two of every three scans go on to Google; one in nine sends private feedback instead */
const clicksAt = (t: number) => Math.floor(t / 3) * 2 + Math.min(t % 3, 2);
const caughtAt = (t: number) => (t < 5 ? 0 : Math.floor((t - 5) / 9) + 1);

/** [scans, Google clicks] for the 13 days before today */
const DAYS = [
  [62, 40],
  [71, 49],
  [58, 38],
  [84, 57],
  [96, 66],
  [118, 82],
  [104, 70],
  [66, 44],
  [74, 52],
  [69, 45],
  [88, 61],
  [101, 70],
  [121, 84],
];
const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S", "M", "T", "W", "T", "F", "S", "Now"];
const MAX = 140;

const STARS = [
  { label: "5★", count: 68, tone: "bg-g-green" },
  { label: "4★", count: 18, tone: "bg-g-blue" },
  { label: "3★", count: 7, tone: "bg-g-yellow" },
  { label: "1–2★", count: 7, tone: "bg-g-red" },
];
const CELLS = STARS.flatMap((s) => Array.from({ length: s.count }, () => s.tone));

type Kpi = {
  label: string;
  icon: LucideIcon;
  bg: string;
  dark?: boolean;
  value: string;
  bump: number;
  plus?: boolean;
  note: string;
};

/* ---------- pieces ---------- */
function KpiTile({ k, live }: { k: Kpi; live: boolean }) {
  const Icon = k.icon;
  return (
    <li
      className={cn(
        "relative isolate overflow-hidden p-4 max-bp481:p-3",
        k.bg,
        k.dark ? "text-ink" : "text-white",
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.22)_1px,transparent_1.3px)] bg-[size:14px_14px]"
      />
      <div className="flex items-center justify-between gap-2">
        <span className="truncate bg-white px-1.5 py-0.5 text-[0.75rem] font-semibold text-ink">
          {k.label}
        </span>
        <Icon aria-hidden className="size-4 shrink-0" />
      </div>
      <div className="relative mt-3">
        <span
          key={k.bump}
          className="block font-display text-[clamp(1.6rem,1.35rem+0.6vw,2.25rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums"
          style={play(live && k.bump > 0, `roll-in 0.5s ${EASE} both`)}
        >
          {k.value}
        </span>
        {k.plus && live && k.bump > 0 && (
          <span
            key={`p${k.bump}`}
            className="absolute top-0 right-0 text-[0.8125rem] font-bold"
            style={{ animation: "float-up 1.3s ease-out both" }}
          >
            +1
          </span>
        )}
      </div>
      <p
        className={cn(
          "mt-3 inline-block max-w-full truncate px-1.5 py-0.5 align-top text-[0.75rem] font-medium",
          k.dark ? "bg-ink/10" : "bg-black/20",
        )}
      >
        {k.note}
      </p>
    </li>
  );
}

function Bar({ v, tone, delay, live }: { v: number; tone: string; delay: number; live: boolean }) {
  return (
    <span
      className="relative h-full w-full max-w-[0.85rem] origin-bottom"
      style={play(live, `grow-y 0.9s ${EASE} ${delay}s both`)}
    >
      <span
        className={cn("absolute inset-0 origin-bottom", tone)}
        style={{ transform: `scaleY(${v})`, transition: `transform 0.7s ${EASE}` }}
      />
    </span>
  );
}

const panel = "bg-canvas p-4 ring-1 ring-line max-bp481:p-3";
const panelTitle = "text-[0.875rem] font-semibold text-ink";
const legendDot = "inline-block size-2.5 align-[-1px]";

/**
 * The owner's dashboard as a live product window (example data): four colour KPI tiles that tick up as
 * scans arrive, a 14-day activity chart whose "today" columns grow, the star breakdown as a grid of
 * squares (new reviews pop in), and the QR codes ranked by scans, reshuffling live, with the weak one
 * flagged and a tip typing out. Loops run only while on screen; reduced motion shows a still frame.
 * Desktop: sidebar + main + QR rail. ≤1199: the rail moves under the main area. ≤767: no sidebar.
 */
export function DashboardDemo() {
  const [root, live] = useLive<HTMLDivElement>(0.25);
  const t = useLoop(TICK, live);

  const scans = 1284 + t;
  const clicks = 876 + clicksAt(t);
  const caught = 23 + caughtAt(t);
  const kpis: Kpi[] = [
    {
      label: "Scans",
      icon: ScanLine,
      bg: "bg-g-blue",
      value: scans.toLocaleString("en-US"),
      bump: t,
      plus: true,
      note: "▲ 18% this week",
    },
    {
      label: "Google clicks",
      icon: MousePointerClick,
      bg: "bg-g-green",
      value: clicks.toLocaleString("en-US"),
      bump: clicksAt(t),
      plus: true,
      note: "▲ 22% this week",
    },
    {
      label: "Conversion",
      icon: Percent,
      bg: "bg-g-yellow",
      dark: true,
      value: `${((clicks / scans) * 100).toFixed(1)}%`,
      bump: t,
      note: "of scans reach Google",
    },
    {
      label: "Private feedback",
      icon: ShieldCheck,
      bg: "bg-g-red",
      value: String(caught),
      bump: caughtAt(t),
      plus: true,
      note: "sent to you first",
    },
  ];

  const today = [38 + t, 26 + clicksAt(t)];
  const todayV = Math.min(today[0] / MAX, 0.86);
  const bars = [...DAYS, today];

  const reviews = Math.floor(t / 3);
  const newCell = reviews > 0 ? 67 - ((reviews * 7) % 60) : -1;

  const counts = SPOTS.map((_, i) => scansAt(i, t));
  const order = SPOTS.map((_, i) => i).sort((a, b) => counts[b] - counts[a] || a - b);

  const last = Math.max(t - 1, 0);
  const event =
    last % 9 === 4
      ? { title: "Private feedback", icon: ShieldCheck, bg: "bg-g-red" }
      : last % 3 !== 2
        ? { title: "Google click", icon: MousePointerClick, bg: "bg-g-green" }
        : { title: "New scan", icon: ScanLine, bg: "bg-g-blue" };
  const EventIcon = event.icon;

  return (
    <div className="relative">
      {/* the four-colour block the window sits on (the buttons' signature, scaled up) */}
      <span
        aria-hidden
        className="absolute inset-0 translate-x-4 translate-y-4 bg-[linear-gradient(90deg,var(--color-g-blue)_0_25%,var(--color-g-red)_25%_50%,var(--color-g-yellow)_50%_75%,var(--color-g-green)_75%)] max-bp768:translate-x-2 max-bp768:translate-y-2"
      />

      <div
        ref={root}
        aria-hidden
        className="relative bg-canvas shadow-[0_40px_80px_-40px_rgb(27_30_35/0.45)] ring-1 ring-black/10"
      >
        {/* window bar */}
        <div className="flex h-11 items-center gap-3 border-b border-line bg-surface-2 px-4">
          <span className="flex gap-1.5">
            <span className="size-2.5 bg-g-red" />
            <span className="size-2.5 bg-g-yellow" />
            <span className="size-2.5 bg-g-green" />
          </span>
          <span className="mx-auto min-w-0 truncate bg-canvas px-3 py-1 font-mono text-[0.75rem] text-muted ring-1 ring-line">
            /app/dashboard
          </span>
          <span className="flex items-center gap-1.5 text-[0.75rem] font-semibold text-success">
            <span className="relative flex size-2">
              {live && (
                <span className="absolute inset-0 animate-ping rounded-full bg-g-green opacity-70" />
              )}
              <span className="relative size-2 rounded-full bg-g-green" />
            </span>
            Live
          </span>
        </div>

        <div className="grid grid-cols-[3.75rem_minmax(0,1fr)_20rem] max-bp1200:grid-cols-[3.75rem_minmax(0,1fr)] max-bp768:grid-cols-1">
          {/* sidebar */}
          <div className="flex flex-col items-center gap-2 border-r border-line bg-surface-2 py-4 max-bp768:hidden">
            {[LayoutDashboard, QrCode, Inbox, Star, MapPin, Settings].map((Icon, i) => (
              <span
                key={i}
                className={cn(
                  "relative grid size-10 place-items-center",
                  i === 0 ? "bg-g-blue text-white" : "text-muted",
                )}
              >
                <Icon className="size-[1.1rem]" />
                {i === 2 && (
                  <span className="absolute top-0 right-0 grid size-4 place-items-center bg-g-red text-[0.75rem] leading-none font-bold text-white">
                    3
                  </span>
                )}
              </span>
            ))}
          </div>

          {/* main */}
          <div className="min-w-0 p-5 max-bp481:p-3">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[0.75rem] text-muted">Corner Café · all locations</p>
                <p className="font-display text-[1.25rem] leading-tight font-semibold text-ink">
                  Dashboard
                </p>
              </div>
              <div className="flex gap-2 text-[0.75rem] font-semibold text-ink">
                <span className="inline-flex items-center gap-1 bg-canvas px-2.5 py-1.5 ring-1 ring-line">
                  Last 14 days <ChevronDown className="size-3.5" />
                </span>
                <span className="inline-flex items-center gap-1 bg-canvas px-2.5 py-1.5 ring-1 ring-line max-bp390:hidden">
                  All QR codes <ChevronDown className="size-3.5" />
                </span>
              </div>
            </div>

            <ul className="mt-4 grid grid-cols-4 gap-3 max-bp992:grid-cols-2 max-bp481:gap-2">
              {kpis.map((k) => (
                <KpiTile key={k.label} k={k} live={live} />
              ))}
            </ul>

            <div className="mt-3 grid h-[15.5rem] grid-cols-[minmax(0,1fr)_15.5rem] gap-3 max-bp801:h-auto max-bp801:grid-cols-1">
              {/* daily activity */}
              <div className={cn(panel, "flex flex-col max-bp801:h-[15rem]")}>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <p className={panelTitle}>Daily activity</p>
                  <p className="flex gap-3 text-[0.75rem] text-muted">
                    <span>
                      <span className={cn(legendDot, "bg-g-blue")} /> Scans
                    </span>
                    <span>
                      <span className={cn(legendDot, "bg-g-green")} /> Google clicks
                    </span>
                  </p>
                </div>
                <div className="relative mt-4 min-h-0 flex-1">
                  {/* guide lines */}
                  <span className="absolute inset-x-0 top-0 border-t border-dashed border-line" />
                  <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-line" />
                  <span className="absolute inset-x-0 bottom-0 border-t border-line" />
                  <div className="absolute inset-0 flex items-end gap-[clamp(0.2rem,0.55vw,0.55rem)]">
                    {bars.map(([s, c], i) => (
                      <div
                        key={i}
                        className={cn(
                          "flex h-full flex-1 items-end justify-center gap-[2px]",
                          i === bars.length - 1 && "bg-g-blue/8",
                          i < 4 && "max-bp576:hidden",
                        )}
                      >
                        <Bar
                          v={Math.min(s / MAX, 0.86)}
                          tone="bg-g-blue"
                          delay={i * 0.04}
                          live={live}
                        />
                        <Bar
                          v={Math.min(c / MAX, 0.86)}
                          tone="bg-g-green"
                          delay={i * 0.04 + 0.05}
                          live={live}
                        />
                      </div>
                    ))}
                  </div>
                  {/* today's tooltip rides on top of the growing column */}
                  <div
                    className="pointer-events-none absolute inset-y-0 right-0 w-px"
                    style={{
                      transform: `translateY(${(1 - todayV) * 100}%)`,
                      transition: `transform 0.7s ${EASE}`,
                    }}
                  >
                    <span className="absolute right-0 bottom-full mb-1.5 bg-ink px-2 py-1 text-[0.75rem] font-semibold whitespace-nowrap text-white tabular-nums">
                      Today · {today[0]} scans
                    </span>
                  </div>
                </div>
                <div className="mt-2 flex gap-[clamp(0.2rem,0.55vw,0.55rem)] font-mono text-[0.75rem] text-muted">
                  {DAY_LABELS.map((d, i) => (
                    <span
                      key={i}
                      className={cn(
                        "flex-1 text-center",
                        i === 13 && "font-semibold text-ink",
                        i < 4 && "max-bp576:hidden",
                      )}
                    >
                      {i === 13 ? "" : d}
                    </span>
                  ))}
                </div>
              </div>

              {/* star breakdown */}
              <div className={cn(panel, "flex flex-col")}>
                <div className="flex items-center justify-between gap-2">
                  <p className={panelTitle}>Star breakdown</p>
                  <p className="flex items-center gap-1 font-display text-[1rem] font-semibold text-ink">
                    4.8 <Star className="size-4 fill-star text-star" />
                  </p>
                </div>
                <div className="relative mt-3 grid grid-cols-20 gap-[3px]">
                  {/* one sweeping cover reveals the squares left to right (one layer, not 100) */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -inset-px z-20 origin-right bg-canvas"
                    style={
                      live ? { animation: `wipe-x 0.9s ${EASE} 0.2s both` } : { display: "none" }
                    }
                  />
                  {CELLS.map((tone, i) => (
                    <span
                      key={i === newCell ? `n${reviews}` : i}
                      className={cn(
                        "aspect-square",
                        tone,
                        i === newCell && live && "relative z-10 ring-2 ring-ink",
                      )}
                      style={i === newCell ? play(live, "sq-pop 0.55s ease-out both") : undefined}
                    />
                  ))}
                </div>
                <p className="mt-auto flex flex-wrap gap-x-2.5 gap-y-1 pt-3 text-[0.75rem] text-muted">
                  {STARS.map((s) => (
                    <span key={s.label} className="whitespace-nowrap">
                      <span className={cn(legendDot, s.tone)} /> {s.label} {s.count}%
                    </span>
                  ))}
                </p>
                <p className="mt-1.5 text-[0.75rem] text-muted">
                  <span
                    key={reviews}
                    className="inline-block font-semibold text-ink tabular-nums"
                    style={play(live && reviews > 0, `roll-in 0.5s ${EASE} both`)}
                  >
                    {312 + reviews}
                  </span>{" "}
                  Google reviews
                </p>
              </div>
            </div>
          </div>

          {/* QR codes rail */}
          <div className="border-l border-line bg-surface-2 p-4 max-bp1200:col-span-2 max-bp1200:grid max-bp1200:grid-cols-2 max-bp1200:gap-4 max-bp1200:border-t max-bp1200:border-l-0 max-bp768:col-span-1 max-bp768:grid-cols-1 max-bp481:p-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className={panelTitle}>QR codes</p>
                <span className="text-[0.75rem] text-muted">by scans</span>
              </div>
              <ol className="relative mt-3 h-[calc(4*3.5rem+3*0.375rem)]">
                {SPOTS.map((s, i) => {
                  const rank = order.indexOf(i);
                  return (
                    <li
                      key={s.name}
                      className="absolute inset-x-0 top-0 flex h-14 items-center gap-2.5 bg-canvas px-3 ring-1 ring-line"
                      style={{
                        transform: `translateY(calc(${rank} * 3.875rem))`,
                        transition: `transform 0.7s ${EASE}`,
                      }}
                    >
                      <span className="w-3 font-mono text-[0.75rem] text-muted">{rank + 1}</span>
                      <span className="grid size-9 shrink-0 place-items-center bg-surface-2">
                        <QrGlyph seed={s.seed} className={cn("size-7 fill-current", s.tone)} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.8125rem] font-semibold text-ink">
                          {s.name}
                        </span>
                        <span className="block text-[0.75rem] text-muted">{s.kind}</span>
                      </span>
                      {s.weak && (
                        <span className="bg-danger-soft px-1.5 py-0.5 text-[0.75rem] font-semibold text-danger">
                          Weak
                        </span>
                      )}
                      <span
                        key={counts[i]}
                        className="w-10 text-right font-display text-[1rem] font-semibold text-ink tabular-nums"
                        style={play(live && t > 0, `roll-in 0.5s ${EASE} both`)}
                      >
                        {counts[i]}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* weak-QR tip */}
            <div className="mt-3 flex gap-3 bg-canvas p-3 ring-1 ring-line max-bp1200:mt-0 max-bp1200:self-end">
              <span className="grid size-9 shrink-0 place-items-center bg-g-red text-white">
                <Lightbulb className="size-[1.1rem]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.8125rem] font-semibold text-ink">Window seat is a weak QR</p>
                <div className="mt-0.5 text-[0.8125rem] leading-snug text-copy">
                  <TypeText
                    key={Math.floor(t / 7)}
                    text="4 scans this week. Try a tabletop stand at eye level."
                    delay={0.3}
                    live={live}
                  />
                </div>
                <span className="mt-2 inline-flex items-center gap-1.5 bg-ink px-2.5 py-1.5 text-[0.75rem] font-semibold text-white">
                  <Printer className="size-3.5" /> Reprint as a stand
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* live event toast (wide screens) */}
      <div
        aria-hidden
        data-in="fly-l"
        data-in-delay="0.9"
        className="absolute -top-9 -left-10 z-10 max-bp1400:hidden"
      >
        <div
          key={t}
          className="flex items-center gap-3 bg-canvas p-3 pr-5 shadow-[0_20px_40px_-20px_rgb(27_30_35/0.55)] ring-1 ring-black/5"
          style={play(live && t > 0, `pop-in 0.5s ${EASE} both`)}
        >
          <span className={cn("grid size-9 place-items-center text-white", event.bg)}>
            <EventIcon className="size-[1.1rem]" />
          </span>
          <span>
            <span className="block text-[0.8125rem] font-semibold text-ink">{event.title}</span>
            <span className="block text-[0.75rem] text-muted">
              {SPOTS[SEQ[last % SEQ.length]].name} · just now
            </span>
          </span>
        </div>
      </div>

      <p className="sr-only">
        Example dashboard for Corner Café over the last 14 days: 1,284 QR scans, 876 Google clicks
        (68% of scans reach Google), 23 private feedback messages, a 4.8-star average from 312
        Google reviews, and QR codes ranked by scans, with the Window seat code flagged as weak and
        a tip to reprint it as a tabletop stand.
      </p>
    </div>
  );
}
