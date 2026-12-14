import Link from "next/link";
import { MessageSquareReply, MousePointerClick, QrCode, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "@/config/site";
import { demoHref } from "@/content/home";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CurrentYear } from "./current-year";
import { Logo } from "./logo";
import { Entry } from "@/components/motion/entry";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "QR studio", href: "/#print-studio" },
      { label: "Dashboard", href: "/#dashboard" },
      { label: "Replies", href: "/#reply" },
      { label: "Competitors", href: "/#competitors" },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#faq" },
      { label: "Book a demo", href: demoHref },
    ],
  },
];

const FLOW: { label: string; Icon: LucideIcon; tone: string }[] = [
  { label: "Scan", Icon: QrCode, tone: "bg-g-blue" },
  { label: "Tap", Icon: MousePointerClick, tone: "bg-g-red" },
  { label: "5 stars", Icon: Star, tone: "bg-g-yellow" },
  { label: "Reply", Icon: MessageSquareReply, tone: "bg-g-green" },
];

/**
 * Footer: brand + one line + demo button, two link columns and the product flow as four colour tiles
 * (Scan → Tap → 5 stars → Reply), then a giant quiet wordmark on a four-colour rule and the legal line.
 * Server component, no JS. Square design.
 */
export function Footer() {
  return (
    <footer className="relative isolate overflow-x-clip border-t border-line bg-surface">
      <Entry className="container-site pt-[clamp(3rem,5vw,5.5rem)]">
        <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.2fr)] gap-x-[clamp(2rem,5vw,6rem)] gap-y-12 max-bp1200:grid-cols-2 max-bp768:grid-cols-1">
          {/* brand */}
          <div className="max-w-[24rem]">
            <Link
              href="/"
              aria-label={`${site.name}, home`}
              className="inline-flex min-h-11 items-center"
            >
              <Logo className="text-[1.75rem]" />
            </Link>
            <p className="mt-4 text-[1.0625rem] leading-[1.55] text-copy">
              QR codes that turn happy customers into Google reviews.
            </p>
            <div className="mt-7">
              <Button href={demoHref} arrow="right">
                Book a demo
              </Button>
            </div>
          </div>

          {/* links */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 max-bp390:grid-cols-1">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-label text-primary-ink uppercase">{col.title}</p>
                <ul className="mt-4 space-y-1">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="inline-flex min-h-11 min-w-11 items-center text-[1rem] font-medium text-ink transition-colors duration-200 hover:text-primary-ink"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* the flow in four colour tiles */}
          <div
            aria-hidden
            data-in="deal"
            className="grid grid-cols-2 gap-2 self-start max-bp1200:col-span-2 max-bp1200:grid-cols-4 max-bp768:col-span-1 max-bp576:grid-cols-2"
          >
            {FLOW.map(({ label, Icon, tone }, i) => (
              <div
                key={label}
                className={cn(
                  "relative isolate flex aspect-[5/3] flex-col justify-between overflow-hidden p-4 text-white max-bp1200:aspect-auto max-bp1200:min-h-[7.5rem]",
                  tone,
                )}
              >
                <span className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.22)_1px,transparent_1.3px)] bg-[size:18px_18px]" />
                <span className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center bg-white">
                    <Icon className={cn("size-5", i === 2 ? "fill-star text-star" : "text-ink")} />
                  </span>
                  <span className="bg-black/20 px-1.5 py-0.5 font-mono text-[0.75rem] font-semibold">
                    0{i + 1}
                  </span>
                </span>
                <span className="font-display text-[1.375rem] leading-none font-semibold tracking-[-0.02em]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* giant wordmark on the four-colour rule */}
        <div
          aria-hidden
          data-in="up"
          className="@container mt-[clamp(1rem,2.5vw,2.5rem)] select-none"
        >
          <Logo className="flex text-[15.8cqw]" />
          <span className="mt-[clamp(0.75rem,1.5vw,1.5rem)] grid h-2 grid-cols-4">
            <span className="bg-g-blue" />
            <span className="bg-g-red" />
            <span className="bg-g-yellow" />
            <span className="bg-g-green" />
          </span>
        </div>

        {/* legal line: copyright and Google note left; policies and makers right */}
        <div className="flex items-center justify-between gap-x-10 gap-y-4 py-6 text-[0.875rem] text-muted max-bp1500:flex-col max-bp1500:items-start max-bp768:text-[1rem]">
          <div className="leading-relaxed">
            <p>
              © <CurrentYear /> {site.name} by {site.company.brand.label}. All rights reserved.
            </p>
            <p>Google is a trademark of Google LLC. We are not affiliated with Google.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 max-bp768:flex-col max-bp768:items-start">
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
              {site.legal.map((l) => (
                <Credit key={l.href} {...l} />
              ))}
            </nav>
            <Rule />
            <p className="flex flex-wrap items-center gap-x-1.5">
              by <Credit {...site.company.brand} strong />
              <span aria-hidden className="px-1">
                ·
              </span>
              <Credit {...site.company.parent} />
            </p>
            <Rule />
            <p className="flex flex-wrap items-center gap-x-1.5">
              Design &amp; Develop by <Credit {...site.company.studio} strong />
            </p>
          </div>
        </div>
      </Entry>
    </footer>
  );
}

/** An outside link in the legal line (opens in a new tab). */
function Credit({ label, href, strong }: { label: string; href: string; strong?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={cn(
        "inline-flex min-h-11 items-center transition-colors hover:text-primary-ink",
        strong && "font-semibold text-ink",
      )}
    >
      {label}
    </a>
  );
}

/** Thin divider between the groups of the legal line (hidden once they stack). */
function Rule() {
  return <span aria-hidden className="h-4 w-px bg-line-strong max-bp768:hidden" />;
}
