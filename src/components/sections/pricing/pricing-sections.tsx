import { TwoWayTable } from "@/components/sections/shared/two-way-table";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { pricingPage, type ComparisonText } from "@/content/pricing";

/** Feature Comparison: pelatihan biasa dan Repskill, baris demi baris. */
export function FeatureComparison({ text = pricingPage.comparison }: { text?: ComparisonText }) {
  const { topic, columns, rows, ...header } = text;
  return (
    <Section tone="surface" containerClassName="pt-0 lg:pt-0">
      <SectionHeader {...header} centerOnMobile />
      <TwoWayTable topic={topic} columns={columns} rows={rows} />
    </Section>
  );
}
