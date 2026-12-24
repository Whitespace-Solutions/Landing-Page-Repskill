import type { Metadata } from "next";
import { IdBreadcrumb, RelatedPages, TopicGrid } from "@/components/sections/id/id-sections";
import { PriceLead } from "@/components/sections/id/price-lead";
import { PricingData } from "@/components/sections/pricing/pricing-data";
import { PricingPlans } from "@/components/sections/pricing/pricing-plans";
import { Faq } from "@/components/sections/shared/faq";
import { PageHero } from "@/components/sections/shared/page-hero";
import { VisualCta } from "@/components/sections/shared/visual-cta";
import { idPricingPage as page } from "@/content/id/pricing";
import { idPages } from "@/content/id/routes";
import { fetchPublicPricing } from "@/lib/public-pricing";

export const metadata: Metadata = page.metadata;

export default async function IdPricingPage() {
  // Sama dengan `/pricing/`: harga masuk ke HTML saat build, lalu browser menggantinya dengan yang terbaru
  const built = await fetchPublicPricing(AbortSignal.timeout(10_000));
  if (built.status === "ready") {
    const known: Record<string, string> = page.plans.copy.features;
    const missing = built.pricing.plans.flatMap((plan) => plan.features).filter((feature) => !known[feature]);
    if (missing.length > 0) console.warn("Harga (id): fitur tanpa terjemahan, tampil apa adanya:", missing);
  } else {
    console.warn("Harga (id): built without prices in the HTML", built);
  }

  return (
    <PricingData initial={built.status === "ready" ? built : null}>
      <IdBreadcrumb page={idPages.pricing} />
      <PageHero {...page.hero} lead={<PriceLead />} centerOnMobile />
      <PricingPlans text={page.plans} />
      <TopicGrid {...page.credits} />
      <Faq {...page.faq} tone="surface" />
      <RelatedPages {...page.related} current={idPages.pricing} />
      <VisualCta {...page.cta} visual={page.ctaVisual} centerOnMobile />
    </PricingData>
  );
}
