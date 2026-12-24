import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { GuideBreadcrumb } from "@/components/sections/guide/guide-parts";
import { JsonLd } from "@/components/seo/json-ld";
import { ArrowRight } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { Section, type SectionTone } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { siteConfig } from "@/config/site";
import { idHome, idPages, type IdPage } from "@/content/id/routes";
import type { DialogueData, NumberedStepsData, ScorecardData, Topics } from "@/content/id/types";
import { cn } from "@/lib/cn";
import { PrintButton } from "./print-button";

/** Data terstruktur BreadcrumbList; alamat dari akar situs, mis. `/id/harga/`. */
export function BreadcrumbJsonLd({ items }: { items: { label: string; href: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.label,
          item: new URL(item.href, siteConfig.url).toString(),
        })),
      }}
    />
  );
}

/** Jejak halaman di atas hero: Beranda / halaman ini. */
export function IdBreadcrumb({ page }: { page: IdPage }) {
  return (
    <Container className="pt-6">
      <BreadcrumbJsonLd items={[idHome, page]} />
      <GuideBreadcrumb items={[idHome, { label: page.label }]} />
    </Container>
  );
}

/** Judul section + kisi butir bergaris (pola "Custom work" di Enterprise), dengan `<h3>` per butir. */
export function TopicGrid({ items, tone, ...header }: Topics & { tone?: SectionTone }) {
  return (
    <Section tone={tone}>
      <SectionHeader {...header} centerOnMobile />
      <Reveal className="mt-10 lg:mt-14">
        <div
          className={cn(
            "grid gap-x-16 md:grid-cols-2",
            items.length % 3 === 0 && "lg:grid-cols-3 lg:gap-x-12",
          )}
        >
          {items.map((item) => (
            <div key={item.title} className="border-t border-line py-7">
              <h3 className="text-h3">{item.title}</h3>
              <p className="mt-2 max-w-[52ch] leading-relaxed text-brand-charcoal">{item.body}</p>
              {item.ask && (
                <p className="mt-3 max-w-[52ch] leading-relaxed font-semibold text-brand-grey">{item.ask}</p>
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/** Empat langkah bernomor (pola "From first call to daily use" di Enterprise). */
export function NumberedSteps({
  steps,
  tone = "linen",
  ...header
}: NumberedStepsData & { tone?: SectionTone }) {
  return (
    <Section tone={tone}>
      <SectionHeader {...header} layout="side" centerOnMobile />
      <Reveal className="mt-10 lg:mt-14">
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-brand-grey pt-5">
              <span className="text-sm font-bold text-brand-orange-deep">{i + 1}</span>
              <h3 className="mt-1 text-h3">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-brand-charcoal">{step.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

/** Dialog lengkap: balon pembeli (kiri) dan sales (kanan) seperti mockup chat, dengan penjelasan di sebelahnya mulai `lg`. */
export function Dialogue({
  scene,
  buyer,
  rep,
  whyLabel,
  turns,
  tone,
  ...header
}: DialogueData & { tone?: SectionTone }) {
  return (
    <Section tone={tone}>
      <SectionHeader {...header} centerOnMobile />
      <p className="mt-8 max-w-[70ch] rounded-card bg-brand-linen p-5 leading-relaxed text-brand-charcoal sm:p-6">
        <RichText text={scene} />
      </p>
      <ol className="mt-10 border-t border-line">
        {turns.map((turn) => (
          <li
            key={turn.buyer}
            className="grid gap-6 border-b border-line py-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14"
          >
            <div className="flex flex-col gap-4">
              <Line label={buyer} text={turn.buyer} side="left" />
              <Line label={rep} text={turn.rep} side="right" />
            </div>
            <div className="lg:pt-6">
              <h3 className="text-sm font-bold text-brand-orange-deep">{whyLabel}</h3>
              <p className="mt-2 max-w-[60ch] leading-relaxed text-brand-charcoal">{turn.why}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Line({ label, text, side }: { label: string; text: string; side: "left" | "right" }) {
  const right = side === "right";
  return (
    <div className={cn("flex max-w-[88%] flex-col gap-1.5", right ? "items-end self-end" : "self-start")}>
      <span className="text-caption font-bold tracking-[0.1em] text-brand-charcoal">{label}</span>
      <p
        className={cn(
          "px-4 py-3 leading-relaxed text-brand-grey",
          right
            ? "rounded-[14px_14px_4px_14px] bg-brand-linen"
            : "rounded-[14px_14px_14px_4px] border border-line bg-surface",
        )}
      >
        {text}
      </p>
    </div>
  );
}

/** Lembar penilaian. `print-sheet`: hanya section ini yang ikut tercetak (aturannya di globals.css). */
export function Scorecard({
  id,
  tone,
  print,
  blanks,
  columns,
  rows,
  nextLabel,
  ...header
}: ScorecardData & { id: string; tone?: SectionTone }) {
  return (
    <Section id={id} tone={tone} className="print-sheet">
      <SectionHeader {...header} centerOnMobile />
      <div className="mt-10 rounded-card border border-line bg-white p-4 sm:p-8 lg:mt-14 print:mt-6 print:border-0 print:p-0">
        <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-3 print:grid-cols-3">
          {blanks.map((label) => (
            <div key={label} className="flex items-end gap-3 border-b border-brand-charcoal/40 pb-1.5">
              <dt className="text-sm font-semibold whitespace-nowrap text-brand-charcoal">{label}</dt>
              <dd className="h-6 flex-1" />
            </div>
          ))}
        </dl>
        <table className="mt-8 w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-brand-charcoal/40 text-sm text-brand-charcoal">
              <th scope="col" className="py-3 pr-3 font-bold">
                {columns.criterion}
              </th>
              <th scope="col" className="w-14 py-3 text-center font-bold sm:w-24">
                {columns.yes}
              </th>
              <th scope="col" className="w-14 py-3 text-center font-bold sm:w-24">
                {columns.no}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.criterion} className="border-b border-line">
                <th scope="row" className="py-4 pr-3 font-semibold text-brand-grey print:py-2.5">
                  {i + 1}. {row.criterion}
                  <span className="mt-0.5 block text-sm font-normal text-brand-charcoal">{row.hint}</span>
                </th>
                <TickBox />
                <TickBox />
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 text-sm font-semibold text-brand-charcoal">{nextLabel}</p>
        <div className="mt-8 border-b border-brand-charcoal/40" />
      </div>
      <div className="mt-8 flex justify-center lg:justify-start print:hidden">
        <PrintButton>{print}</PrintButton>
      </div>
    </Section>
  );
}

const TickBox = () => (
  <td className="py-4 print:py-2.5">
    <span className="mx-auto block size-6 rounded-md border-[1.5px] border-brand-charcoal" aria-hidden />
  </td>
);

/** Kartu ke halaman `/id` lainnya; judul tiap kartu = pertanyaan yang dijawab halaman itu. */
export function RelatedPages({
  current,
  tone,
  ...header
}: {
  eyebrow: string;
  title: string;
  current?: IdPage;
  tone?: SectionTone;
}) {
  const pages: IdPage[] = Object.values(idPages).filter((page) => page.href !== current?.href);
  return (
    <Section tone={tone}>
      <SectionHeader {...header} centerOnMobile />
      <Stagger className={cn("mt-10 grid gap-3", pages.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
        {pages.map((page) => (
          <StaggerItem key={page.href}>
            <Link
              href={page.href}
              className="group flex h-full items-center justify-between gap-4 rounded-xl border border-line bg-white px-5 py-4 font-semibold text-brand-grey transition duration-200 hover:-translate-y-0.5 hover:border-brand-amber hover:shadow-glow"
            >
              {page.question}
              <ArrowRight
                size={16}
                className="flex-none text-brand-charcoal transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-grey"
              />
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
