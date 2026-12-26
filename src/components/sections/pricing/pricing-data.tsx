"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Faq } from "@/components/sections/shared/faq";
import type { FaqData } from "@/content/types";
import { fetchPublicPricing, type PricingResult } from "@/lib/public-pricing";

const PricingContext = createContext<PricingResult | null>(null);

/** Hasil `GET /api/public/pricing`; `null` selama memuat bila build tidak membawa harga. */
export const usePublicPricing = () => useContext(PricingContext);

/** Batas tunggu harga terbaru, supaya harga dari saat build tidak bertahan di layar bila backend menggantung. */
const LIVE_TIMEOUT_MS = 15_000;

/**
 * Satu kali muat untuk seluruh halaman Pricing: kartu harga dan tanya-jawab membaca jawaban yang sama. `initial` = harga
 * dari saat build, tampil sampai jawaban terbaru datang; jawaban itu selalu menggantikannya, juga bila gagal.
 */
export function PricingData({ initial, children }: { initial: PricingResult | null; children: ReactNode }) {
  const [result, setResult] = useState(initial);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(new DOMException("it took too long to answer", "TimeoutError")),
      LIVE_TIMEOUT_MS,
    );
    fetchPublicPricing(controller.signal)
      .then(setResult)
      .catch((err: unknown) => {
        if (!(err instanceof DOMException && err.name === "AbortError")) throw err;
      })
      .finally(() => clearTimeout(timeout));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (result?.status === "unavailable") console.error(`Pricing: ${result.cause} (${result.detail})`);
  }, [result]);

  return <PricingContext value={result}>{children}</PricingContext>;
}

/**
 * Tanya-jawab harga. Isinya diubah di Super Admin (Plans & prices) tanpa deploy situs ini; teks bawaan halaman
 * (`text`) tampil selama memuat, saat backend gagal, dan selama Super Admin belum menerbitkan tanya-jawabnya sendiri.
 */
export function PricingFaq({ text, list }: { text: FaqData; list: "faq" | "faqId" }) {
  const result = usePublicPricing();
  const published = result?.status === "ready" ? result.pricing[list] : undefined;
  return <Faq {...text} items={published ?? text.items} />;
}
