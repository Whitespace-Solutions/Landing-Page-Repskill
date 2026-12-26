import type { Metadata } from "next";
import { PriceLead } from "@/components/sections/id/price-lead";
import { PricingData, PricingFaq } from "@/components/sections/pricing/pricing-data";
import { PricingPlans } from "@/components/sections/pricing/pricing-plans";
import { FeatureComparison } from "@/components/sections/pricing/pricing-sections";
import { EnterpriseBand } from "@/components/sections/shared/enterprise-band";
import { PageHero } from "@/components/sections/shared/page-hero";
import { VisualCta } from "@/components/sections/shared/visual-cta";
import { idHomePage } from "@/content/id/home";
import { idPricingPage as page } from "@/content/id/pricing";
import { fetchPublicPricing } from "@/lib/public-pricing";

export const metadata: Metadata = page.metadata;

export default async function IdPricingPage() {
  // Sama dengan `/pricing/`: harga masuk ke HTML saat build, lalu browser menggantinya dengan yang terbaru
  const built = await fetchPublicPricing(AbortSignal.timeout(10_000));
  if (built.status === "ready") {
    const known: Record<string, string> = page.plans.copy.features;
    const missing = built.pricing.plans.flatMap((plan) =>
      plan.features.filter((line, i) => !plan.featuresId?.[i]?.trim() && !known[line]),
    );
    if (missing.length > 0) console.warn("Harga (id): fitur tanpa terjemahan, tampil apa adanya:", missing);
  } else {
    console.warn("Harga (id): built without prices in the HTML", built);
  }

  return (
    <PricingData initial={built.status === "ready" ? built : null}>
      <PageHero {...page.hero} lead={<PriceLead />} centerOnMobile />
      <PricingPlans text={page.plans} />
      <EnterpriseBand {...idHomePage.content.enterprise} flush />
      <FeatureComparison text={page.comparison} />
      <PricingFaq text={page.faq} list="faqId" />
      <VisualCta {...page.cta} visual={page.ctaVisual} centerOnMobile />
    </PricingData>
  );
}
