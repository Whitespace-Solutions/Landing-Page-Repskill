import type { Metadata } from "next";
import { IdBreadcrumb, NumberedSteps, RelatedPages, TopicGrid } from "@/components/sections/id/id-sections";
import { Faq } from "@/components/sections/shared/faq";
import { PageHero } from "@/components/sections/shared/page-hero";
import { VisualCta } from "@/components/sections/shared/visual-cta";
import { idChoosingPage as page } from "@/content/id/choosing";
import { idPages } from "@/content/id/routes";

export const metadata: Metadata = page.metadata;

export default function IdChoosingPage() {
  return (
    <>
      <IdBreadcrumb page={idPages.choosing} />
      <PageHero {...page.hero} centerOnMobile />
      <TopicGrid {...page.criteria} tone="surface" />
      <NumberedSteps {...page.trial} />
      <TopicGrid {...page.answers} />
      <Faq {...page.faq} tone="surface" />
      <RelatedPages {...page.related} current={idPages.choosing} />
      <VisualCta {...page.cta} visual={page.ctaVisual} centerOnMobile />
    </>
  );
}
