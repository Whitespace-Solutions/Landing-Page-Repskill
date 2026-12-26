import type { Metadata } from "next";
import { IdBreadcrumb, NumberedSteps, RelatedPages, TopicGrid } from "@/components/sections/id/id-sections";
import { Faq } from "@/components/sections/shared/faq";
import { FeatureSplit } from "@/components/sections/shared/feature-split";
import { PageHero } from "@/components/sections/shared/page-hero";
import { VisualCta } from "@/components/sections/shared/visual-cta";
import { idRolePlayPage as page } from "@/content/id/role-play";
import { idPages } from "@/content/id/routes";

export const metadata: Metadata = page.metadata;

export default function IdRolePlayPage() {
  return (
    <>
      <IdBreadcrumb page={idPages.rolePlay} />
      <PageHero {...page.hero} centerOnMobile />
      <NumberedSteps {...page.steps} />
      <FeatureSplit {...page.modes} centerOnMobile />
      <FeatureSplit {...page.review} centerOnMobile tone="surface" reverse />
      <FeatureSplit {...page.sample} centerOnMobile />
      <TopicGrid {...page.details} tone="surface" />
      <Faq {...page.faq} />
      <RelatedPages {...page.related} current={idPages.rolePlay} tone="surface" />
      <VisualCta {...page.cta} visual={page.ctaVisual} centerOnMobile />
    </>
  );
}
