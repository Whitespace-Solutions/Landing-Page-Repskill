import { EnterpriseBand } from "@/components/sections/shared/enterprise-band";
import { ClientLogos } from "@/components/sections/shared/client-logos";
import { Faq } from "@/components/sections/shared/faq";
import { showClients, showSuccessStories } from "@/config/visibility";
import { clientsSection, homeFaq, type HomeContent } from "@/content/home";
import { CaseStudies } from "./case-studies";
import { Differentiators } from "./differentiators";
import { Hero } from "./hero";
import { HomeCta } from "./home-cta";
import { Problem } from "./problem";
import { Solution } from "./solution";

/**
 * Seluruh isi Home, satu desain untuk `/` dan `/id/`: section, urutan, dan gambarnya selalu sama, hanya teks dan tautannya
 * yang berbeda. Tanpa `content` tiap section memakai teks Inggris bawaannya.
 */
export function HomeSections({ content }: { content?: HomeContent }) {
  return (
    <>
      <Hero {...content?.hero} />
      <Solution {...content?.solution} />
      <Problem {...content?.problem} />
      <Differentiators {...content?.differentiators} />
      {showSuccessStories && <CaseStudies {...content?.caseStudies} />}
      {showClients && <ClientLogos {...(content?.clients ?? clientsSection)} />}
      <EnterpriseBand {...content?.enterprise} tone="white" />
      <Faq {...(content?.faq ?? homeFaq)} tone="surface" />
      <HomeCta {...content?.cta} singleLineTitle />
    </>
  );
}
