import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers/providers";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { PauseOffscreen } from "@/components/motion/pause-offscreen";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: site.locale, url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.lang} className={fontVariables} suppressHydrationWarning>
      <body>
        {/* intro plays once per tab: mark repeat views before first paint so the loader never flashes */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{sessionStorage.getItem("ra-intro")&&(document.documentElement.dataset.intro="seen")}catch(e){}`,
          }}
        />
        <SkipLink />
        <Providers>
          <Header />
          <main id="main" className="overflow-x-clip">
            {children}
          </main>
          <Footer />
          <PauseOffscreen />
        </Providers>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
