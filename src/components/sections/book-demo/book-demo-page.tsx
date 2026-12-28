import { Stagger, StaggerItem, Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { BookDemoPage } from "@/content/book-demo";
import { DemoForm } from "./demo-form";

/** Halaman Book Demo, satu desain untuk `/book-demo/` dan `/id/book-demo/`: intro di kiri, formulir di kanan. */
export function BookDemoPageView({ page }: { page: BookDemoPage }) {
  return (
    <section className="relative overflow-hidden bg-white lg:flex lg:min-h-[calc(100svh-72px)] lg:items-center">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/0 from-30% to-surface"
        aria-hidden
      />
      {/* Langkah 3 (`data-booking` di DemoForm): intro disembunyikan dan panel selebar halaman, supaya Cal.com tampil tiga kolom */}
      <Container className="group relative grid items-start gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16 lg:py-8 lg:has-[[data-booking]]:grid-cols-1">
        <Stagger
          className="flex flex-col gap-6 group-has-[[data-booking]]:hidden lg:sticky lg:top-28 lg:gap-5"
          stagger={0.1}
        >
          <StaggerItem className="text-center lg:text-left">
            <Eyebrow>{page.eyebrow}</Eyebrow>
          </StaggerItem>
          <StaggerItem>
            {/* HP: text-display-mobile + baris dipatah di `\n` supaya tepat dua baris; mulai sm ukuran & alur normal */}
            <h1 className="text-center text-display-mobile text-balance whitespace-pre-line sm:text-display sm:whitespace-normal lg:text-left">
              {page.title}
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="text-center text-lead text-pretty text-brand-charcoal lg:text-left">{page.lead}</p>
          </StaggerItem>
          <StaggerItem className="mt-2 flex flex-col gap-3 border-t border-line pt-6 lg:mt-1 lg:pt-5">
            <span className="text-eyebrow text-brand-orange-deep">{page.expectationsLabel}</span>
            <ul className="flex flex-col gap-3">
              {page.expectations.map((item) => (
                <li key={item} className="flex items-start gap-3 text-brand-grey">
                  <span className="mt-2.5 size-1.5 flex-none rounded-full bg-brand-grey" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.2}>
          <DemoForm page={page} />
        </Reveal>
      </Container>
    </section>
  );
}
