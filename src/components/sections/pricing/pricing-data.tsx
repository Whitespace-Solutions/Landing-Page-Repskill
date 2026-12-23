"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Faq } from "@/components/sections/shared/faq";
import { pricingPage } from "@/content/pricing";
import { fetchPublicPricing, type PricingResult } from "@/lib/public-pricing";

const PricingContext = createContext<PricingResult | null>(null);

/** Hasil `GET /api/public/pricing`; `null` selama memuat. */
export const usePublicPricing = () => useContext(PricingContext);

/** Satu kali muat untuk seluruh halaman Pricing: kartu harga dan tanya-jawab membaca jawaban yang sama. */
export function PricingData({ children }: { children: ReactNode }) {
  const [result, setResult] = useState<PricingResult | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublicPricing(controller.signal)
      .then(setResult)
      .catch((err: unknown) => {
        if (!(err instanceof DOMException && err.name === "AbortError")) throw err;
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (result?.status === "unavailable") console.error(`Pricing: ${result.reason}`);
  }, [result]);

  return <PricingContext value={result}>{children}</PricingContext>;
}

/**
 * Tanya-jawab harga. Isinya diubah di Super Admin (Plans & prices) tanpa deploy situs ini; teks di `src/content/pricing.ts`
 * tampil selama memuat, saat backend gagal, dan selama Super Admin belum menerbitkan tanya-jawabnya sendiri.
 */
export function PricingFaq() {
  const result = usePublicPricing();
  const published = result?.status === "ready" ? result.pricing.faq : undefined;
  return <Faq {...pricingPage.faq} items={published ?? pricingPage.faq.items} />;
}
