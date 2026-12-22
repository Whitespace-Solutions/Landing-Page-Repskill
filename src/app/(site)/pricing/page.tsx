import type { Metadata } from "next";
import { PricingPlans } from "@/components/sections/pricing/pricing-plans";
import { FeatureComparison } from "@/components/sections/pricing/pricing-sections";
import { EnterpriseBand } from "@/components/sections/shared/enterprise-band";
import { Faq } from "@/components/sections/shared/faq";
import { PageHero } from "@/components/sections/shared/page-hero";
import { VisualCta } from "@/components/sections/shared/visual-cta";
import { pricingPage } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Pricing: Monthly, Annual, and Enterprise",
  description:
    "One price for your whole company with unlimited team members. See monthly and annual prices in rupiah, credit top-ups, and custom enterprise work.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero {...pricingPage.hero} centerOnMobile />
      <PricingPlans />
      <EnterpriseBand flush />
      <FeatureComparison />
      <Faq {...pricingPage.faq} />
      <VisualCta {...pricingPage.cta} visual={pricingPage.ctaVisual} centerOnMobile />
    </>
  );
}
