import { JsonLd } from "@/components/seo/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { RichText } from "@/components/ui/rich-text";
import { Section, type SectionTone } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { FaqData } from "@/content/types";

/** Tanya-jawab dengan `<details>` bawaan browser (jalan tanpa JavaScript), plus data terstruktur FAQPage untuk mesin pencari. */
export function Faq({ eyebrow, title, items, tone = "white" }: FaqData & { tone?: SectionTone }) {
  return (
    <Section id="faq" tone={tone}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer.replaceAll("**", "") },
          })),
        }}
      />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
        <SectionHeader eyebrow={eyebrow} title={title} centerOnMobile />
        <Reveal>
          <div className="border-t border-line">
            {items.map((item) => (
              <details key={item.question} className="group border-b border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-brand-grey [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="flex-none transition-transform group-open:rotate-45"
                    aria-hidden
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="max-w-[65ch] pb-6 text-base leading-relaxed whitespace-pre-line text-brand-charcoal">
                  <RichText text={item.answer} />
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
