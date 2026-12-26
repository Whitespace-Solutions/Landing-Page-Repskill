import type { Metadata } from "next";
import {
  Dialogue,
  IdBreadcrumb,
  NumberedSteps,
  RelatedPages,
  Scorecard,
  TopicGrid,
} from "@/components/sections/id/id-sections";
import { Faq } from "@/components/sections/shared/faq";
import { FinalCta } from "@/components/sections/shared/final-cta";
import { PageHero } from "@/components/sections/shared/page-hero";
import { idDialoguePage as page } from "@/content/id/dialogue";
import { idPages } from "@/content/id/routes";

export const metadata: Metadata = page.metadata;

export default function IdDialoguePage() {
  return (
    <>
      <IdBreadcrumb page={idPages.dialogue} />
      <PageHero {...page.hero} centerOnMobile />
      <Dialogue {...page.dialogue} />
      <TopicGrid {...page.avoid} tone="surface" />
      <NumberedSteps {...page.practice} />
      <Scorecard {...page.scorecard} id="lembar-penilaian" tone="surface" />
      <Faq {...page.faq} />
      <RelatedPages {...page.related} current={idPages.dialogue} tone="surface" />
      <FinalCta {...page.cta} />
    </>
  );
}
