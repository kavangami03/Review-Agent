/**
 * Site-wide facts in ONE place. Header, footer, metadata, schema, sitemap and
 * robots all read from here, so the business name / URL / contact details are never
 * typed twice. Fill in the real values before launch.
 */
export type NavItem = { label: string; href: string };

export type SiteConfig = {
  name: string;
  /** Default <title> for the home page (50–60 characters). */
  title: string;
  /** Default meta description (140–160 characters). */
  description: string;
  /** Production origin, no trailing slash. */
  url: string;
  lang: string;
  locale: string;
  contact: { phone?: string; email?: string; address?: string };
  socials: NavItem[];
  nav: NavItem[];
  cta: NavItem;
  /** Static routes for sitemap.xml (dynamic routes add their own entries). */
  routes: string[];
};

export const site: SiteConfig = {
  name: "Review Agent",
  title: "Google Review Software for Local Businesses | Review Agent",
  description:
    "Get more 5-star Google reviews, catch unhappy customers early and reply to every review in your voice. Policy-safe. Book a 15-minute demo.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.reviewagent.example",
  lang: "en",
  locale: "en_US",
  contact: {
    phone: "",
    email: "",
    address: "",
  },
  socials: [],
  nav: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Dashboard", href: "/#dashboard" },
    { label: "Replies", href: "/#reply" },
    { label: "Competitors", href: "/#competitors" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  cta: { label: "Book a demo", href: "mailto:hello@reviewagent.example?subject=Demo%20request" },
  routes: ["/"],
};
