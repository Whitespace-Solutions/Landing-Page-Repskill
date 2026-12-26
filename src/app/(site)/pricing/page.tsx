import type { Metadata } from "next";
import { PricingData, PricingFaq } from "@/components/sections/pricing/pricing-data";
import { PricingPlans } from "@/components/sections/pricing/pricing-plans";
import { FeatureComparison } from "@/components/sections/pricing/pricing-sections";
import { EnterpriseBand } from "@/components/sections/shared/enterprise-band";
import { PageHero } from "@/components/sections/shared/page-hero";
import { VisualCta } from "@/components/sections/shared/visual-cta";
import { pricingPage } from "@/content/pricing";
import { fetchPublicPricing } from "@/lib/public-pricing";

export const metadata: Metadata = {
  title: "Pricing: Monthly, Annual, and Enterprise",
  description:
    "One price for your whole company with unlimited team members. See monthly and annual prices in rupiah, credit top-ups, and custom enterprise work.",
};

export default async function PricingPage() {
  // Sekali saat build: harga masuk ke HTML statis supaya terbaca mesin pencari. Gagal = halaman tanpa angka, build tetap jalan.
  const built = await fetchPublicPricing(AbortSignal.timeout(10_000));
  if (built.status !== "ready") console.warn("Pricing: built without prices in the HTML", built);

  return (
    <PricingData initial={built.status === "ready" ? built : null}>
      <PageHero {...pricingPage.hero} centerOnMobile />
      <PricingPlans />
      <EnterpriseBand flush />
      <FeatureComparison />
      <PricingFaq text={pricingPage.faq} list="faq" />
      <VisualCta {...pricingPage.cta} visual={pricingPage.ctaVisual} centerOnMobile />
    </PricingData>
  );
}
