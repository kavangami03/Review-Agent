"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Shared helpers for the "live" product demos (How it works, Dashboard): every loop runs only while its
 * block is on screen and the visitor allows motion; otherwise the demos show their final, static state.
 */

/** `[ref, live]`: live is true while the element is on screen and reduced motion is off. */
export function useLive<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold });
    if (ref.current) io.observe(ref.current);
    return () => {
      mql.removeEventListener("change", sync);
      io.disconnect();
    };
  }, [threshold]);
  return [ref, visible && !reduce] as const;
}

/** Counts up every `ms` while `on`; key animated content on it to replay CSS animations. */
export function useLoop(ms: number, on: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(t);
  }, [ms, on]);
  return n;
}

/** Types `text` out character by character after `delay` s. Space is reserved, so nothing shifts. */
export function TypeText({
  text,
  delay = 0,
  cps = 30,
  live,
}: {
  text: string;
  delay?: number;
  cps?: number;
  live: boolean;
}) {
  const [shown, setShown] = useState(live ? 0 : text.length);
  useEffect(() => {
    if (!live) return;
    let i = 0;
    let tick: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      tick = setInterval(() => {
        i += 1;
        setShown(i);
        if (i >= text.length) clearInterval(tick);
      }, 1000 / cps);
    }, delay * 1000);
    return () => {
      clearTimeout(start);
      clearInterval(tick);
    };
  }, [live, text, delay, cps]);
  const n = live ? shown : text.length;
  return (
    <span className="relative block">
      <span className="invisible">{text}</span>
      <span className="absolute inset-0">
        {text.slice(0, n)}
        {live && n < text.length && (
          <span className="ml-px inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-pulse bg-current" />
        )}
      </span>
    </span>
  );
}

/** One-shot CSS animation while live; nothing (final state) otherwise. */
export const play = (live: boolean, value: string): CSSProperties | undefined =>
  live ? { animation: value } : undefined;
