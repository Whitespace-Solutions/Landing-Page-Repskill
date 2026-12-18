"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { pricingPage, type PricingPlan } from "@/content/pricing";
import { cn } from "@/lib/cn";
import { buildPlanColumns, fetchPublicPricing, type PricingResult } from "@/lib/public-pricing";
import { PlanCheck, PlanTag } from "./plan-parts";
import { TokenAddOnCard } from "./token-addon";

const PANEL = "overflow-hidden rounded-panel border border-line bg-white";

/**
 * Satu panel putih langsung di bawah hero (tanpa judul terlihat), dibagi kolom dengan garis tipis: Monthly · Annual
 * (langganan) · Add-on credits. Mulai `lg` berjejer; di bawahnya bertumpuk. Harga dimuat dari backend di browser
 * (`src/lib/public-pricing.ts`); selama memuat tampil kerangka, dan bila belum ada harga yang dipublikasikan atau
 * backend gagal, panel diganti kartu Book a demo dengan alasan sebenarnya. Warna minimal: hanya tombol paket `badge`
 * (Annual) yang oranye.
 */
export function PricingPlans() {
  const { plans } = pricingPage;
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

  return (
    // Plans dan Feature Comparison sama-sama `surface`: padding bawah Plans saja yang jadi jarak (Comparison tanpa padding atas)
    <Section id="plans" tone="surface" containerClassName="pb-12 lg:pb-20">
      {/* Judul hanya untuk pembaca layar; secara visual panel langsung tampil di bawah hero */}
      <h2 className="sr-only">{plans.title}</h2>
      {result === null ? (
        <PlansSkeleton label={plans.loadingLabel} />
      ) : result.status === "ready" ? (
        <ReadyPlans result={result} />
      ) : (
        <Unavailable result={result} />
      )}
    </Section>
  );
}

function ReadyPlans({ result }: { result: Extract<PricingResult, { status: "ready" }> }) {
  const { plans, addOn } = buildPlanColumns(result.pricing, pricingPage.plans.copy);
  return (
    <Reveal
      className={cn(
        "grid divide-y divide-line lg:divide-x lg:divide-y-0",
        PANEL,
        addOn ? "lg:grid-cols-3" : "lg:grid-cols-2",
      )}
    >
      {plans.map((plan) => (
        <PlanColumn key={plan.name} plan={plan} />
      ))}
      {addOn && <TokenAddOnCard addOn={addOn} />}
    </Reveal>
  );
}

/** Kerangka kolom selama harga dimuat: garis `bg-line` pada panel yang sama, tanpa angka. */
function PlansSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-busy="true" className={cn("grid divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0", PANEL)}>
      <span className="sr-only">{label}</span>
      {[0, 1, 2].map((i) => (
        <div key={i} aria-hidden className="flex min-h-80 flex-col gap-4 p-6 sm:p-8 lg:min-h-[28rem] lg:p-7 xl:p-8">
          <div className="h-5 w-1/3 rounded bg-line" />
          <div className="mt-2 h-9 w-2/3 rounded bg-line" />
          <div className="h-3 w-1/2 rounded bg-line" />
          <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6">
            <div className="h-3 w-5/6 rounded bg-line" />
            <div className="h-3 w-4/6 rounded bg-line" />
            <div className="h-3 w-3/6 rounded bg-line" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Belum ada harga yang dipublikasikan, atau gagal dimuat: jalur Book a demo, bukan angka lama. */
function Unavailable({ result }: { result: Exclude<PricingResult, { status: "ready" }> }) {
  const { unavailable } = pricingPage.plans;
  const reason =
    result.status === "not-published"
      ? unavailable.notPublished
      : unavailable.failed.replace("{reason}", result.reason);
  return (
    <div className={cn(PANEL, "flex flex-col items-center gap-3 p-8 text-center sm:p-12")}>
      <h3 className="text-h3 text-brand-grey">{unavailable.title}</h3>
      <p className="max-w-md text-sm text-pretty text-brand-charcoal">{unavailable.body}</p>
      <ButtonLink href={unavailable.cta.href} className="mt-3">
        {unavailable.cta.label}
      </ButtonLink>
      <p role="status" className="text-caption text-brand-charcoal">
        {reason}
      </p>
    </div>
  );
}

function PlanColumn({ plan }: { plan: PricingPlan }) {
  const featured = Boolean(plan.badge);
  return (
    <article className="flex min-w-0 flex-col p-6 sm:p-8 lg:p-7 xl:p-8">
      {/* Satu label per kolom supaya nama + label tetap satu baris: badge (Recommended) menggantikan eyebrow */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-h3 text-brand-grey">{plan.name}</h3>
        {plan.badge ? <PlanTag strong>{plan.badge}</PlanTag> : <PlanTag>{plan.eyebrow}</PlanTag>}
      </div>

      <p className="mt-5 flex flex-wrap items-baseline gap-x-1 text-brand-grey">
        <span className="text-base font-bold">{plan.currency}</span>
        <span className="text-h2">{plan.price}</span>
        <span className="text-sm text-brand-charcoal">{plan.period}</span>
      </p>
      <p className="mt-1 text-sm text-brand-charcoal">
        {/* Spasi sungguhan (bukan margin) supaya baris bisa patah di antara bagian-bagiannya */}
        {plan.billing.was && <s className="whitespace-nowrap">{plan.billing.was}</s>}{" "}
        {plan.billing.total && (
          <strong className="whitespace-nowrap text-brand-grey">{plan.billing.total}</strong>
        )}{" "}
        {plan.billing.text}
        {plan.savings && <span className="block font-semibold text-brand-grey">{plan.savings}</span>}
      </p>

      <ul className="mt-6 flex flex-col gap-3 border-t border-line pt-6">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm text-brand-charcoal">
            <PlanCheck />
            <span>
              <RichText text={feature} />
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col items-center gap-2.5 pt-8">
        <ButtonLink href={plan.cta.href} variant={featured ? "primary" : "outline"} className="w-full">
          {plan.cta.label}
        </ButtonLink>
        <span className="text-caption text-brand-charcoal">{plan.note}</span>
      </div>
    </article>
  );
}
