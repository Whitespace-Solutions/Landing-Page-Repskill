import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { DuoIcon } from "@/components/ui/duo-icon";
import { HighlightText } from "@/components/ui/highlight-text";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { problemSection } from "@/content/home";

/** Section masalah di Home: tiga kartu "where it hurts" lalu satu kalimat penutup. */
export function Problem() {
  const { pains, closing, ...header } = problemSection;

  return (
    <Section id="problem" tone="white">
      <SectionHeader {...header} centerOnMobile />

      <Stagger className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14" stagger={0.1}>
        {pains.map((pain) => (
          <StaggerItem
            key={pain.title}
            className="flex h-full flex-col gap-3 rounded-card border border-line bg-white p-6 sm:p-7"
          >
            <DuoIcon name={pain.icon} size={40} animated className="mb-1" />
            <span className="text-h3 text-brand-grey">{pain.title}</span>
            <span className="leading-relaxed text-brand-charcoal">{pain.body}</span>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-8 lg:mt-10">
        <p className="text-h3 text-balance text-brand-grey max-lg:text-center">
          <HighlightText text={closing.text} highlight={closing.highlight} />
        </p>
      </Reveal>
    </Section>
  );
}
