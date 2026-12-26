"use client";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { RichText } from "@/components/ui/rich-text";
import { Section } from "@/components/ui/section";
import { pricingPage, type PlansText, type PricingPlan } from "@/content/pricing";
import { cn } from "@/lib/cn";
import { buildPlanColumns, type PricingResult } from "@/lib/public-pricing";
import { PlanCheck, PlanTag } from "./plan-parts";
import { usePublicPricing } from "./pricing-data";
import { TokenAddOnBar } from "./token-addon";

const CARD = "rounded-panel border bg-white";

/**
 * Dua kartu paket berdampingan langsung di bawah hero (tanpa judul terlihat), lalu satu baris harga credits tambahan. Harga
 * dimuat dari backend saat build dan sekali lagi di browser (`src/lib/public-pricing.ts`); selama memuat tampil harga dari
 * build, atau kerangka bila build tidak membawanya. Bila belum ada harga yang dipublikasikan atau backend gagal, kartunya
 * diganti ajakan Book a demo dengan alasan sebenarnya. Hanya paket `badge` (Annual) yang bergaris dan bertombol oranye.
 */
export function PricingPlans({ text: plans = pricingPage.plans }: { text?: PlansText }) {
  const result = usePublicPricing();

  return (
    // Plans dan Feature Comparison sama-sama `surface`: padding bawah Plans saja yang jadi jarak (Comparison tanpa padding atas)
    <Section id="plans" tone="surface" containerClassName="pb-12 lg:pb-20">
      {/* Judul hanya untuk pembaca layar; secara visual panel langsung tampil di bawah hero */}
      <h2 className="sr-only">{plans.title}</h2>
      {result === null ? (
        <PlansSkeleton label={plans.loadingLabel} />
      ) : result.status === "ready" ? (
        <ReadyPlans result={result} copy={plans.copy} />
      ) : (
        <Unavailable result={result} unavailable={plans.unavailable} />
      )}
    </Section>
  );
}

function ReadyPlans({
  result,
  copy,
}: {
  result: Extract<PricingResult, { status: "ready" }>;
  copy: PlansText["copy"];
}) {
  const { plans, addOn, note } = buildPlanColumns(result.pricing, copy);
  return (
    <Reveal className="flex flex-col gap-4 lg:gap-6">
      {/* Kedua kartu berbagi baris yang sama (subgrid), jadi harga, tombol, dan daftar fiturnya selalu sejajar */}
      <div className="grid gap-4 md:grid-cols-2 md:grid-rows-[repeat(4,auto)] lg:gap-6">
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} hint={copy.ctaHint} />
        ))}
      </div>
      {addOn && <TokenAddOnBar addOn={addOn} />}
      <p className="text-center text-sm text-brand-charcoal">{note}</p>
    </Reveal>
  );
}

/** Kerangka kartu selama harga dimuat: garis `bg-line`, tanpa angka. */
function PlansSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-busy="true" className="grid gap-4 md:grid-cols-2 lg:gap-6">
      <span className="sr-only">{label}</span>
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden
          className={cn(CARD, "flex min-h-[28rem] flex-col gap-4 border-line p-6 sm:p-8 lg:p-10")}
        >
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
function Unavailable({
  result,
  unavailable,
}: {
  result: Exclude<PricingResult, { status: "ready" }>;
  unavailable: PlansText["unavailable"];
}) {
  const reason =
    result.status === "not-published"
      ? unavailable.notPublished
      : unavailable.failed[result.cause].replace("{detail}", result.detail);
  return (
    <div className={cn(CARD, "flex flex-col items-center gap-3 border-line p-8 text-center sm:p-12")}>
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

function PlanCard({ plan, hint }: { plan: PricingPlan; hint: string }) {
  const featured = Boolean(plan.badge);
  return (
    <article
      className={cn(
        CARD,
        "flex min-w-0 flex-col p-6 sm:p-8 md:row-span-4 md:grid md:grid-cols-[minmax(0,1fr)] md:grid-rows-subgrid md:gap-y-0 lg:p-10",
        featured ? "border-brand-orange shadow-float" : "border-line",
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-h3 text-brand-grey">{plan.name}</h3>
          {plan.badge && <PlanTag>{plan.badge}</PlanTag>}
        </div>
        <p className="mt-6 flex flex-wrap items-baseline gap-x-1.5 text-brand-grey">
          <span className="text-h3">{plan.currency}</span>
          <span className="text-h1 tabular-nums">{plan.price}</span>
          <span className="text-brand-charcoal">{plan.period}</span>
        </p>
      </div>

      <p className="mt-2 text-brand-charcoal">
        {/* Spasi sungguhan (bukan margin) supaya baris bisa patah di antara bagian-bagiannya */}
        {plan.billing.was && <s className="whitespace-nowrap">{plan.billing.was}</s>}{" "}
        {plan.billing.total && (
          <strong className="whitespace-nowrap text-brand-grey">{plan.billing.total}</strong>
        )}{" "}
        {plan.billing.text}
        {plan.savings && <span className="block font-semibold text-brand-orange-deep">{plan.savings}</span>}
      </p>

      <div className="mt-7 flex flex-col gap-2.5">
        <ButtonLink
          href={plan.cta.href}
          variant={featured ? "primary" : "outline"}
          size="lg"
          className="w-full"
        >
          {plan.cta.label}
        </ButtonLink>
        <span className="text-center text-caption text-balance text-brand-charcoal">{hint}</span>
      </div>

      <ul className="mt-7 flex flex-col gap-3.5 border-t border-line pt-7">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-brand-charcoal">
            <PlanCheck className="mt-1" />
            <span className="min-w-0 break-words">
              <RichText text={feature} />
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
