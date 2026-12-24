import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { pricingPage, type ComparisonText } from "@/content/pricing";
import { cn } from "@/lib/cn";

/** Centang di dalam lingkaran untuk tabel perbandingan */
function Check({ className }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

function ComparisonValue({
  value,
  highlight,
  yes,
  no,
}: {
  value: boolean | string;
  highlight: boolean;
  yes: string;
  no: string;
}) {
  if (typeof value === "string")
    return <span className="text-sm font-semibold text-brand-charcoal">{value}</span>;
  if (value)
    return (
      <span
        className={cn(
          "flex size-7 items-center justify-center rounded-full",
          highlight ? "bg-brand-orange text-white" : "bg-brand-amber text-brand-grey",
        )}
      >
        <Check />
        <span className="sr-only">{yes}</span>
      </span>
    );
  return (
    <span className="text-xl leading-none text-brand-charcoal/40">
      —<span className="sr-only">{no}</span>
    </span>
  );
}

/** Feature Comparison */
export function FeatureComparison({ text: comparison = pricingPage.comparison }: { text?: ComparisonText }) {
  return (
    <Section tone="surface" containerClassName="pt-0 lg:pt-0">
      <SectionHeader
        eyebrow={comparison.eyebrow}
        title={comparison.title}
        lead={comparison.lead}
        centerOnMobile
      />
      {/* Di bawah `sm` kolom nilai menyempit (judul kolom boleh dua baris) supaya tabel muat di layar ponsel tanpa geser */}
      <Reveal className="mt-10 overflow-x-auto rounded-card border border-line bg-white lg:mt-14">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th className="px-4 py-5 text-eyebrow text-brand-charcoal sm:px-6">{comparison.capability}</th>
              {comparison.columns.map((col, i) => (
                <th
                  key={col}
                  className={cn(
                    "w-22 px-2 py-5 text-center text-sm font-bold sm:w-40 sm:px-6",
                    i === 1 ? "bg-brand-orange/10 text-brand-orange-deep" : "text-brand-charcoal",
                  )}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row.label} className="border-b border-line last:border-b-0">
                <td className="px-4 py-4 text-[15px] font-medium text-brand-grey sm:px-6">{row.label}</td>
                {row.values.map((value, i) => (
                  <td key={i} className={cn("px-2 py-4 sm:px-6", i === 1 && "bg-brand-orange/5")}>
                    <div className="flex justify-center">
                      <ComparisonValue
                        value={value}
                        highlight={i === 1}
                        yes={comparison.yes}
                        no={comparison.no}
                      />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}
