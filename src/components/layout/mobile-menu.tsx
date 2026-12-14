"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "motion/react";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { ease } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { NAV_TONES } from "./header-nav";

/** Accessible full-screen menu for ≤1199px: Esc closes, scroll locks, focus moves in and back. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  // Portal target only exists on the client; the header is transformed (SmartHeader), which would trap a fixed panel.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      toggle?.focus();
    };
  }, [open, lenis]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="hidden size-11 items-center justify-center border border-line-strong bg-surface text-ink transition-colors hover:border-ink max-bp1200:inline-flex"
      >
        {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <m.div
                ref={panelRef}
                id={id}
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: ease.out }}
                className="fixed inset-x-0 top-header bottom-0 z-40 overflow-y-auto bg-canvas"
                data-lenis-prevent
              >
                <nav
                  aria-label="Mobile"
                  className="container-site flex min-h-full flex-col gap-8 py-10"
                >
                  <ul className="flex flex-col">
                    {site.nav.map((item, i) => (
                      <m.li
                        key={item.href}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: ease.out, delay: 0.05 + i * 0.04 }}
                        className="border-b border-line"
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="flex min-h-16 items-center gap-4 text-h4 font-semibold text-ink"
                        >
                          <span
                            aria-hidden
                            className="grid size-8 shrink-0 place-items-center font-mono text-[0.75rem] font-bold text-white"
                            style={{ background: NAV_TONES[i % NAV_TONES.length] }}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                        </Link>
                      </m.li>
                    ))}
                  </ul>
                  <Button
                    href={site.cta.href}
                    size="lg"
                    arrow="right"
                    onClick={() => setOpen(false)}
                    className="w-full"
                  >
                    {site.cta.label}
                  </Button>
                  <Button
                    href={site.app.href}
                    variant="outline"
                    size="lg"
                    onClick={() => setOpen(false)}
                    className="mt-3 w-full"
                  >
                    {site.app.label}
                  </Button>
                </nav>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
