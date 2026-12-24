import type { Metadata } from "next";
import { BreadcrumbJsonLd, RelatedPages, TopicGrid } from "@/components/sections/id/id-sections";
import { Faq } from "@/components/sections/shared/faq";
import { FeatureSplit } from "@/components/sections/shared/feature-split";
import { PageHero } from "@/components/sections/shared/page-hero";
import { StepsTimeline } from "@/components/sections/shared/steps-timeline";
import { VisualCta } from "@/components/sections/shared/visual-cta";
import { siteConfig } from "@/config/site";
import { idHomePage as page } from "@/content/id/home";

export const metadata: Metadata = page.metadata;

export default function IdHomePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: siteConfig.name, href: "/" },
          { label: "Bahasa Indonesia", href: "/id/" },
        ]}
      />
      <PageHero {...page.hero} centerOnMobile />
      <TopicGrid {...page.audience} tone="surface" />
      <StepsTimeline {...page.steps} />
      <FeatureSplit {...page.review} centerOnMobile />
      <RelatedPages {...page.related} tone="surface" />
      <Faq {...page.faq} />
      <VisualCta {...page.cta} visual={page.ctaVisual} centerOnMobile />
    </>
  );
}
