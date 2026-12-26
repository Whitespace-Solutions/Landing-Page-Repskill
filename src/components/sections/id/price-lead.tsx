"use client";

import { usePublicPricing } from "@/components/sections/pricing/pricing-data";
import { idPricingPage } from "@/content/id/pricing";
import { formatCredits, formatIdr } from "@/lib/public-pricing";

/** Kalimat harga di hero `/id/pricing/`, disusun dari daftar harga yang dipublikasikan (dari build, lalu yang terbaru). */
export function PriceLead() {
  const result = usePublicPricing();
  const { price, fallback, scope } = idPricingPage.lead;
  const pricing = result?.status === "ready" ? result.pricing : null;
  const monthly = pricing?.plans.find((plan) => plan.id === "monthly");
  const annual = pricing?.plans.find((plan) => plan.id === "annual");
  const answer =
    pricing && monthly && annual
      ? price
          .replace("{monthly}", formatIdr(monthly.perMonthIdr))
          .replace("{annualPerMonth}", formatIdr(annual.perMonthIdr))
          .replace("{annualTotal}", formatIdr(annual.periodTotalIdr))
          .replace("{ppn}", pricing.ppnBps === null ? "" : ` ${formatCredits(pricing.ppnBps / 100, ".")}%`)
      : fallback;
  return `${answer} ${scope}`;
}
