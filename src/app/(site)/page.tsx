import { CaseStudies } from "@/components/sections/home/case-studies";
import { Differentiators } from "@/components/sections/home/differentiators";
import { Hero } from "@/components/sections/home/hero";
import { HomeCta } from "@/components/sections/home/home-cta";
import { Solution } from "@/components/sections/home/solution";
import { Problem } from "@/components/sections/home/problem";
import { EnterpriseBand } from "@/components/sections/shared/enterprise-band";
import { Faq } from "@/components/sections/shared/faq";
import { ClientLogos } from "@/components/sections/shared/client-logos";
import { showClients, showSuccessStories } from "@/config/visibility";
import { clientsSection, homeFaq } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Solution />
      <Problem />
      <Differentiators />
      {showSuccessStories && <CaseStudies />}
      {showClients && <ClientLogos {...clientsSection} />}
      <EnterpriseBand tone="white" />
      <Faq {...homeFaq} tone="surface" />
      <HomeCta singleLineTitle />
    </>
  );
}
