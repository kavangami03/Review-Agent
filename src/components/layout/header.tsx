import Link from "next/link";
import { site } from "@/config/site";
import { HeaderNav } from "./header-nav";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { SmartHeader } from "@/components/motion/smart-header";
import { Button } from "@/components/ui/button";

/**
 * Header: a square white bar floating under the top edge with the four-colour rule along its foot.
 * Logo left, section links in the middle (sliding hover tile + a colour marker for the section on
 * screen), log in / sign up and demo buttons right. Once the page scrolls (SmartHeader sets data-scrolled) the bar
 * tightens and lifts with a shadow; it hides on scroll down and returns on scroll up. ≤1199px the
 * links move into the mobile menu.
 */
export function Header() {
  return (
    <SmartHeader className="group fixed inset-x-0 top-0 z-50 pt-3">
      <div className="relative mx-auto flex h-[calc(var(--spacing-header)-0.75rem)] w-[calc(100%-2*var(--spacing-gutter))] max-w-[var(--container-site)] items-center justify-between gap-6 bg-surface/95 pr-2 pl-5 shadow-[0_10px_30px_-24px_rgb(27_30_35/0.4)] ring-1 ring-line transition-[max-width,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[scrolled=true]:max-w-[78rem] group-data-[scrolled=true]:shadow-[0_22px_50px_-24px_rgb(27_30_35/0.35)] max-bp576:pl-4">
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          data-header-logo
          className="inline-flex min-h-11 shrink-0 items-center"
        >
          <Logo className="text-[1.375rem]" />
        </Link>

        {site.nav.length > 0 && (
          <nav aria-label="Main" className="max-bp1200:hidden">
            <HeaderNav items={site.nav} />
          </nav>
        )}

        <div className="flex items-center gap-3">
          <Button href={site.app.href} variant="outline" size="sm" className="max-bp576:hidden">
            {site.app.label}
          </Button>
          <Button href={site.cta.href} size="sm" arrow="right" className="max-bp576:hidden">
            {site.cta.label}
          </Button>
          <MobileMenu />
        </div>

        {/* four-colour rule */}
        <span aria-hidden className="absolute inset-x-0 -bottom-px grid h-[3px] grid-cols-4">
          <span className="bg-g-blue" />
          <span className="bg-g-red" />
          <span className="bg-g-yellow" />
          <span className="bg-g-green" />
        </span>
      </div>
    </SmartHeader>
  );
}
