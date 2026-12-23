import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Section, type SectionTone } from "@/components/ui/section";
import { enterpriseBand } from "@/content/enterprise";
import { cn } from "@/lib/cn";

/** Ajakan ke halaman Enterprise: panel gelap satu baris. `flush` = menempel ke section di atasnya (Pricing). */
export function EnterpriseBand({ tone = "surface", flush = false }: { tone?: SectionTone; flush?: boolean }) {
  return (
    <Section tone={tone} containerClassName={cn(flush && "pt-0 lg:pt-0")}>
      <Reveal className="flex flex-col items-start justify-between gap-6 rounded-panel bg-brand-grey p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex max-w-[640px] flex-col gap-3">
          <h2 className="text-h2 text-balance">{enterpriseBand.title}</h2>
          <p className="text-base leading-relaxed text-line">{enterpriseBand.body}</p>
        </div>
        <ButtonLink href={enterpriseBand.cta.href} size="lg" withArrow className="flex-none">
          {enterpriseBand.cta.label}
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
