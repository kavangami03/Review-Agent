"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  BarChart3,
  Check,
  MapPin,
  Printer,
  ShieldCheck,
  Shuffle,
  Store,
  UserRound,
  Utensils,
} from "lucide-react";
import tablePhoto from "@/assets/images/home/home-cafe-table.jpg";
import { QrGlyph } from "./phone-screens";
import { PocketCard, ReceiptStrip, TableSticker, TabletopStand } from "./printables";
import { cn } from "@/lib/utils";

const SPOTS = [
  {
    label: "Table 4",
    qr: 1,
    Icon: Utensils,
    tile: "bg-g-blue text-white",
    bar: "bg-g-blue",
    scans: 128,
  },
  {
    label: "Front counter",
    qr: 2,
    Icon: Store,
    tile: "bg-g-green text-white",
    bar: "bg-g-green",
    scans: 96,
  },
  {
    label: "Mia · barista",
    qr: 3,
    Icon: UserRound,
    tile: "bg-g-yellow text-ink",
    bar: "bg-g-yellow",
    scans: 74,
  },
] as const;

const COLOURS = [
  { name: "Ocean blue", acc: "var(--color-primary)", fg: "var(--color-on-primary)" },
  { name: "Emerald", acc: "var(--color-success)", fg: "#fff" },
  { name: "Tomato red", acc: "var(--color-danger)", fg: "#fff" },
  { name: "Sunflower", acc: "var(--color-g-yellow)", fg: "var(--color-ink)" },
  { name: "Midnight", acc: "var(--color-ink)", fg: "#fff" },
] as const;

/** s = artboard scale, sm = artboard scale on small phones */
const FORMATS = [
  { label: "Stand", name: "Tabletop stand", Print: TabletopStand, s: 1.2, sm: 0.95 },
  { label: "Sticker", name: "Table sticker", Print: TableSticker, s: 1.55, sm: 1.2 },
  { label: "Card", name: "Pocket card", Print: PocketCard, s: 1.45, sm: 0.95 },
  { label: "Receipt", name: "Receipt strip", Print: ReceiptStrip, s: 1.2, sm: 0.95 },
] as const;

const HEADLINES = ["How was your visit?", "Enjoyed your coffee?", "Tell us how we did"];
const TICK = 2200;
const legend = "font-mono text-[0.75rem] tracking-[0.08em] text-muted uppercase";
const accFill = "bg-[var(--acc)] transition-colors duration-500";

/** Mini drawing of each print format for the format picker. */
function FormatGlyph({ i }: { i: number }) {
  const card = "bg-white shadow-[0_2px_6px_rgb(27_30_35/0.22)] ring-1 ring-line";
  return (
    <span aria-hidden className="flex h-9 items-center">
      {i === 0 && (
        <span className={cn("flex h-9 w-6 flex-col overflow-hidden", card)}>
          <span className={cn("h-2 shrink-0", accFill)} />
          <QrGlyph className="m-auto size-4 fill-ink" />
        </span>
      )}
      {i === 1 && (
        <span className={cn("grid size-8 place-items-center rounded-full p-[3px]", accFill)}>
          <span className="grid size-full place-items-center rounded-full bg-white">
            <QrGlyph className="size-3.5 fill-ink" />
          </span>
        </span>
      )}
      {i === 2 && (
        <span className={cn("flex h-6 w-9 overflow-hidden", card)}>
          <span className={cn("w-1/2", accFill)} />
          <QrGlyph className="m-auto size-3.5 fill-ink" />
        </span>
      )}
      {i === 3 && (
        <span className={cn("flex h-9 w-5 flex-col items-center gap-1 pt-1", card)}>
          <span className={cn("h-1.5 w-3", accFill)} />
          <QrGlyph className="size-3.5 fill-ink" />
        </span>
      )}
    </span>
  );
}

/**
 * Print studio demo, modelled on the portal's "Create QR" + print screens. A product window (controls on
 * the left, a print proof on the right) sits on a full-bleed angled slab painted in the chosen colour;
 * two cards float around it: the stand on a real café table, and scans per spot (every QR is tracked).
 * The controls are real radio groups. While on screen it changes one option per tick by itself; any
 * interaction hands control to the visitor. Reduced motion: no autoplay, no idle motion.
 */
export function StudioDemo() {
  const [spot, setSpot] = useState(0);
  const [colour, setColour] = useState(0);
  const [format, setFormat] = useState(0);
  const [headline, setHeadline] = useState(0);
  const [printed, setPrinted] = useState(0);
  const [toast, setToast] = useState(false);
  const [manual, setManual] = useState(false);
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);
  const [reduce, setReduce] = useState(false);
  const tick = useRef(0);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setEntered(true);
      },
      { threshold: 0.2 },
    );
    if (root.current) io.observe(root.current);
    return () => {
      mql.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const playing = visible && !manual && !reduce;
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      const n = ++tick.current;
      if (n % 2) setFormat((f) => (f + 1) % FORMATS.length);
      else setColour((c) => (c + 1) % COLOURS.length);
      if (n % 6 === 0) setSpot((s) => (s + 1) % SPOTS.length);
      if (n % 8 === 0) setHeadline((h) => (h + 1) % HEADLINES.length);
    }, TICK);
    return () => clearInterval(t);
  }, [playing]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 1800);
    return () => clearTimeout(t);
  }, [toast, printed]);

  const take = (fn: () => void) => () => {
    setManual(true);
    fn();
  };
  const print = take(() => {
    setPrinted((p) => p + 1);
    setToast(true);
  });

  const s = SPOTS[spot];
  const c = COLOURS[colour];
  const f = FORMATS[format];
  const props = { label: s.label, headline: HEADLINES[headline], seed: spot };
  const show = entered || reduce;
  const vars = {
    "--acc": c.acc,
    "--acc-fg": c.fg,
    "--play": visible ? "running" : "paused",
  } as CSSProperties;

  return (
    <div ref={root} style={vars} className="relative pb-16 max-bp1400:pb-0">
      <p className="sr-only">
        Example of the print studio in the portal: choose where the QR goes, a colour, a print
        format and a headline. Every table, counter or team member gets its own QR and its own scan
        count.
      </p>
      <p className="sr-only" aria-live="polite">
        {manual &&
          `${toast ? "Ready to print. " : ""}${f.name} for ${s.label}, ${c.name}, headline “${HEADLINES[headline]}”.`}
      </p>

      {/* ===== the editor window, on its colour slab ===== */}
      <div
        className={cn(
          "relative isolate mx-auto w-[min(100%,68rem)] transition-[opacity,translate] duration-1000 ease-[var(--ease-out-expo)]",
          show ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0",
        )}
      >
        {/* full-bleed angled slab in the chosen colour (cross-faded layers: opacity only) */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[38%] -bottom-12 left-1/2 -z-10 w-[100vw] -translate-x-1/2 -skew-y-3 overflow-hidden"
        >
          {COLOURS.map((k, i) => (
            <span
              key={k.name}
              className={cn(
                "absolute inset-0 transition-opacity duration-700",
                i === colour ? "opacity-100" : "opacity-0",
              )}
              style={{ background: k.acc }}
            />
          ))}
          <span className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.3)_1.2px,transparent_1.5px)] bg-[size:22px_22px]" />
          {/* QR finder marks, slowly turning */}
          <span className="absolute top-[22%] left-[5%] grid size-40 [animation:turn_48s_linear_infinite] place-items-center border-[14px] border-white/30 [animation-play-state:var(--play)] motion-reduce:animate-none">
            <span className="size-12 bg-white/30" />
          </span>
          <span className="absolute right-[4%] bottom-[10%] grid size-28 [animation:turn_40s_linear_infinite_reverse] place-items-center border-[10px] border-white/30 [animation-play-state:var(--play)] motion-reduce:animate-none">
            <span className="size-8 bg-white/30" />
          </span>
        </div>

        <div className="overflow-hidden bg-white shadow-[0_60px_120px_-50px_rgb(27_30_35/0.55)] ring-1 ring-black/5">
          {/* window bar */}
          <div
            aria-hidden
            className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3"
          >
            <span className="flex gap-1.5">
              <span className="size-2.5 bg-g-red" />
              <span className="size-2.5 bg-g-yellow" />
              <span className="size-2.5 bg-g-green" />
            </span>
            <span className="text-[0.8125rem] text-muted">
              QR codes <span className="px-1">›</span>
              <span className="font-semibold text-ink">New QR code</span>
            </span>
            <span className="border border-line px-2.5 py-0.5 font-mono text-[0.75rem] text-muted uppercase max-bp576:hidden">
              Example
            </span>
          </div>

          <div className="grid grid-cols-[20rem_minmax(0,1fr)] max-bp992:grid-cols-1">
            {/* ----- controls ----- */}
            <div className="flex flex-col gap-5 border-r border-line p-5 max-bp992:grid max-bp992:grid-cols-2 max-bp992:gap-x-6 max-bp992:border-r-0 max-bp576:grid-cols-1 max-bp576:p-4">
              <fieldset>
                <legend className={legend}>Where it goes</legend>
                <div className="mt-2 grid gap-1.5">
                  {SPOTS.map((o, i) => (
                    <label
                      key={o.label}
                      className="flex min-h-11 cursor-pointer items-center gap-3 border border-line bg-white px-2.5 py-2 transition-[border-color,box-shadow] duration-300 hover:border-line-strong has-checked:border-[var(--acc)] has-checked:ring-3 has-checked:ring-[var(--acc)]/20 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
                    >
                      <input
                        type="radio"
                        name={`${id}-spot`}
                        className="sr-only"
                        checked={spot === i}
                        onChange={take(() => setSpot(i))}
                      />
                      <span
                        aria-hidden
                        className={cn("grid size-7 shrink-0 place-items-center", o.tile)}
                      >
                        <o.Icon className="size-4" strokeWidth={2.25} />
                      </span>
                      <span className="text-small font-semibold text-ink">{o.label}</span>
                      <span className="ml-auto font-mono text-[0.75rem] text-muted">
                        QR #{o.qr}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className={legend}>Colour</legend>
                <div className="mt-2.5 flex gap-2.5">
                  {COLOURS.map((k, i) => (
                    <label
                      key={k.name}
                      className="hit-area relative grid size-8 cursor-pointer place-items-center shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)] transition-transform duration-200 hover:scale-110 has-checked:ring-2 has-checked:ring-ink has-checked:ring-offset-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ink"
                      style={{ background: k.acc }}
                    >
                      <input
                        type="radio"
                        name={`${id}-colour`}
                        aria-label={k.name}
                        className="sr-only"
                        checked={colour === i}
                        onChange={take(() => setColour(i))}
                      />
                      {colour === i && (
                        <Check
                          aria-hidden
                          className="size-4"
                          strokeWidth={3}
                          style={{ color: k.fg }}
                        />
                      )}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className={legend}>Format</legend>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {FORMATS.map((o, i) => (
                    <label
                      key={o.label}
                      className="flex min-h-11 cursor-pointer flex-col items-center gap-1.5 border border-line bg-white pt-2.5 pb-2 transition-[border-color,box-shadow] duration-300 hover:border-line-strong has-checked:border-[var(--acc)] has-checked:ring-3 has-checked:ring-[var(--acc)]/20 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
                    >
                      <input
                        type="radio"
                        name={`${id}-format`}
                        aria-label={o.name}
                        className="sr-only"
                        checked={format === i}
                        onChange={take(() => setFormat(i))}
                      />
                      <FormatGlyph i={i} />
                      <span aria-hidden className="text-[0.75rem] font-semibold text-ink">
                        {o.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <p className={legend} id={`${id}-hl`}>
                  Headline
                </p>
                <button
                  type="button"
                  aria-describedby={`${id}-hl`}
                  onClick={take(() => setHeadline((h) => (h + 1) % HEADLINES.length))}
                  className="mt-2 flex min-h-11 w-full items-center gap-2 border border-line bg-white px-3 text-left text-small font-semibold text-ink transition-colors hover:border-line-strong"
                >
                  <span key={headline} className="[animation:type-in_0.6s_steps(20,end)_both]">
                    {HEADLINES[headline]}
                  </span>
                  <Shuffle aria-hidden className="ml-auto size-4 shrink-0 text-muted" />
                  <span className="sr-only">(try another headline)</span>
                </button>
                <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[0.75rem] font-semibold">
                  <span className="inline-flex items-center gap-1 bg-g-green-soft px-2 py-1 text-success">
                    <ShieldCheck aria-hidden className="size-3.5" /> Google-safe
                  </span>
                  <span className="sr-only">Blocked words:</span>
                  {["free", "discount", "prize"].map((w) => (
                    <span
                      key={w}
                      className="bg-g-red-soft px-2 py-1 text-danger line-through decoration-2"
                    >
                      {w}
                    </span>
                  ))}
                </p>
              </div>

              <button
                type="button"
                onClick={print}
                className={cn(
                  "mt-auto flex min-h-12 w-full items-center justify-center gap-2 text-small font-semibold text-[var(--acc-fg)] transition-transform duration-150 active:scale-[0.98] max-bp992:col-span-2 max-bp576:col-span-1",
                  accFill,
                )}
              >
                <Printer aria-hidden className="size-4" /> Print {f.name.toLowerCase()}
              </button>
            </div>

            {/* ----- print proof ----- */}
            <div
              aria-hidden
              className="relative isolate flex min-h-[36rem] items-center justify-center overflow-hidden bg-[linear-gradient(180deg,var(--color-surface),var(--color-canvas-end))] max-bp992:order-first max-bp992:min-h-[32rem] max-bp992:border-b max-bp992:border-line max-bp576:min-h-[27rem]"
            >
              <span className="absolute inset-0 -z-10 bg-[radial-gradient(var(--color-line-strong)_1px,transparent_1.2px)] [mask-image:radial-gradient(75%_70%_at_50%_50%,#000,transparent)] bg-[size:20px_20px]" />
              {/* crop marks */}
              <span className="absolute top-5 left-5 size-5 border-t-[1.5px] border-l-[1.5px] border-ink/40" />
              <span className="absolute top-5 right-5 size-5 border-t-[1.5px] border-r-[1.5px] border-ink/40" />
              <span className="absolute bottom-5 left-5 size-5 border-b-[1.5px] border-l-[1.5px] border-ink/40" />
              <span className="absolute right-5 bottom-5 size-5 border-r-[1.5px] border-b-[1.5px] border-ink/40" />
              {/* colour bar + registration mark, like a print proof */}
              <span className="absolute top-6 left-12 flex gap-1">
                {["bg-g-blue", "bg-g-red", "bg-g-yellow", "bg-g-green"].map((b) => (
                  <span key={b} className={cn("size-3", b)} />
                ))}
                <span className={cn("size-3", accFill)} />
              </span>
              <svg
                viewBox="0 0 24 24"
                className="absolute top-[1.125rem] right-12 size-6 fill-none stroke-ink/45"
                strokeWidth="1.25"
              >
                <circle cx="12" cy="12" r="6.5" />
                <path d="M12 1v22M1 12h22" />
              </svg>

              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={`${format}-${printed}`}
                  initial={{ opacity: 0, y: 70, rotate: -5 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -50, rotate: 4 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="[animation:bob_6s_ease-in-out_infinite] [animation-play-state:var(--play)] motion-reduce:animate-none">
                    <div
                      className="scale-[var(--s)] max-bp576:scale-[var(--sm)]"
                      style={{ "--s": f.s, "--sm": f.sm } as CSSProperties}
                    >
                      <f.Print {...props} />
                    </div>
                  </div>
                </m.div>
              </AnimatePresence>

              <AnimatePresence>
                {toast && (
                  <m.span
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-14 flex items-center gap-1.5 bg-ink px-3.5 py-2 text-[0.8125rem] font-semibold text-white shadow-lg"
                  >
                    <span className="grid size-4 place-items-center bg-g-green">
                      <Check className="size-3" strokeWidth={3.5} />
                    </span>
                    Ready to print
                  </m.span>
                )}
              </AnimatePresence>

              <p className="absolute bottom-5 left-12 font-mono text-[0.75rem] text-muted uppercase">
                Proof · {s.label} · QR #{s.qr}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== floating cards (stack under the window below 1400) ===== */}
      <div
        aria-hidden
        className="max-bp1400:mt-12 max-bp1400:flex max-bp1400:flex-wrap max-bp1400:items-start max-bp1400:justify-center max-bp1400:gap-6"
      >
        {/* in real life */}
        <figure
          className={cn(
            "absolute top-[16%] -right-6 z-10 w-[18rem] rotate-3 bg-white p-2 pb-2.5 shadow-[0_40px_70px_-30px_rgb(27_30_35/0.55)] ring-1 ring-black/5 transition-[opacity,translate] delay-300 duration-1000 ease-[var(--ease-out-expo)] max-bp1400:static max-bp1400:rotate-2 max-bp390:w-full",
            show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
          )}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={tablePhoto}
              alt=""
              fill
              sizes="288px"
              quality={75}
              className="object-cover object-[70%_60%]"
            />
            <div className="absolute bottom-[5%] left-[7%] origin-bottom-left scale-[0.42]">
              <TabletopStand {...props} />
            </div>
          </div>
          <figcaption className="mt-2 flex items-center gap-1.5 px-1 text-[0.8125rem] font-semibold text-ink">
            <MapPin className="size-3.5 text-g-red" strokeWidth={2.5} />
            {s.label} · in your café
          </figcaption>
        </figure>

        {/* every QR is tracked */}
        <div
          className={cn(
            "absolute right-[3%] bottom-0 z-10 w-[18rem] -rotate-2 bg-white p-4 shadow-[0_40px_70px_-30px_rgb(27_30_35/0.55)] ring-1 ring-black/5 transition-[opacity,translate] delay-500 duration-1000 ease-[var(--ease-out-expo)] max-bp1400:static max-bp1400:-rotate-1 max-bp390:w-full",
            show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
          )}
        >
          <p className="flex items-center gap-2 text-small font-semibold text-ink">
            <span className="grid size-6 place-items-center bg-g-blue-soft text-g-blue">
              <BarChart3 className="size-3.5" strokeWidth={2.5} />
            </span>
            Scans this week
            <span className="ml-auto bg-g-green-soft px-2 py-0.5 text-[0.75rem] text-success">
              ▲ 18%
            </span>
          </p>
          <ul className="mt-3 grid gap-1">
            {SPOTS.map((o, i) => (
              <li
                key={o.label}
                className={cn(
                  "px-2 py-1.5 transition-colors duration-300",
                  spot === i && "bg-surface-2",
                )}
              >
                <p className="flex justify-between text-[0.8125rem]">
                  <span className="font-medium text-ink">{o.label}</span>
                  <span className="font-semibold text-ink tabular-nums">{o.scans}</span>
                </p>
                <span className="mt-1 block h-2 overflow-hidden bg-line">
                  <span
                    className={cn(
                      "block h-full origin-left transition-transform duration-1000 ease-[var(--ease-out-expo)]",
                      o.bar,
                    )}
                    style={{
                      transform: `scaleX(${show ? o.scans / 140 : 0})`,
                      transitionDelay: `${700 + i * 150}ms`,
                    }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
