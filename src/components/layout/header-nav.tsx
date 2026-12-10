"use client";

import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/config/site";

/** Section colours, in nav order. */
export const NAV_TONES = [
  "var(--color-g-blue)",
  "var(--color-g-green)",
  "var(--color-g-red)",
  "var(--color-g-yellow)",
  "var(--color-g-blue)",
  "var(--color-g-green)",
];

const INSET = 12;

/** Move the bar under link `i` (or hide it for -1). DOM write only, no re-render. */
function placeBar(ul: HTMLUListElement | null, i: number) {
  const bar = ul?.querySelector<HTMLElement>("[data-bar]");
  const link = ul?.querySelectorAll<HTMLElement>("[data-nav]")[i];
  if (!bar) return;
  if (!link) {
    bar.style.opacity = "0";
    return;
  }
  bar.style.opacity = "1";
  bar.style.background = NAV_TONES[i % NAV_TONES.length];
  bar.style.transform = `translateX(${link.offsetLeft + INSET}px) scaleX(${(link.offsetWidth - INSET * 2) / 100})`;
}

/**
 * Desktop nav with one Google-tabs style colour bar under the links. It rests under the link of the
 * section on screen (scroll spy on a thin band across the middle of the viewport), slides to any link
 * you hover or focus (taking that link's colour), and slides back when you leave. Transform only
 * (translateX + scaleX of a 100px bar). Plain anchors.
 */
export function HeaderNav({ items }: { items: NavItem[] }) {
  const root = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(-1);

  // scroll spy
  useEffect(() => {
    const ids = items.map((i) => i.href.split("#")[1]);
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id),
        );
        let idx = -1;
        ids.forEach((id, i) => {
          if (seen.has(id)) idx = i;
        });
        setActive(idx);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = id && document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  useEffect(() => placeBar(root.current, active), [active]);

  return (
    <ul
      ref={root}
      className="relative flex items-center"
      onMouseLeave={() => placeBar(root.current, active)}
    >
      <span
        aria-hidden
        data-bar
        className="pointer-events-none absolute bottom-1 left-0 h-[3px] w-[100px] origin-left opacity-0 transition-[transform,opacity,background-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
      />
      {items.map((item, i) => (
        <li key={item.href}>
          <a
            data-nav
            href={item.href}
            aria-current={i === active ? "location" : undefined}
            onMouseEnter={() => placeBar(root.current, i)}
            onFocus={() => placeBar(root.current, i)}
            onBlur={() => placeBar(root.current, active)}
            className="relative inline-flex min-h-11 items-center px-3.5 text-[0.9375rem] font-medium text-copy transition-colors duration-200 hover:text-ink aria-[current=location]:text-ink max-bp1400:px-3"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
