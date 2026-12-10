import type { FAQPage, WithContext, SoftwareApplication } from "schema-dts";
import { JsonLd } from "@/components/seo/json-ld";
import { LogoLoader } from "@/components/motion/logo-loader";
import { Entry } from "@/components/motion/entry";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { PrintStudio } from "@/components/home/print-studio";
import { Dashboard } from "@/components/home/dashboard";
import { ReplyProtect } from "@/components/home/reply-protect";
import { Competitors } from "@/components/home/competitors";
import { Pricing } from "@/components/home/pricing";
import { Faq } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";
import { faq } from "@/content/faq";
import { hero } from "@/content/home";
import { site } from "@/config/site";

const appSchema: WithContext<SoftwareApplication> = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: hero.lead,
  url: site.url,
};

const faqSchema: WithContext<FAQPage> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <LogoLoader />
      <Hero />
      <Entry>
        <HowItWorks />
        <PrintStudio />
        <Dashboard />
        <ReplyProtect />
        <Competitors />
        <Pricing />
        <Faq />
        <FinalCta />
      </Entry>
      <JsonLd data={[appSchema, faqSchema]} />
    </>
  );
}
