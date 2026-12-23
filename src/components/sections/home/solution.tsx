"use client";

import Link from "next/link";
import { AppScreen, useTour } from "@/components/mockups/product-tour";
import { Reveal } from "@/components/motion/reveal";
import { ArrowRight } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { solutionSection } from "@/content/home";
import { cn } from "@/lib/cn";

const { tour, sampleNote, ...header } = solutionSection;

/** Tur produk besar di Home, tepat di bawah hero: daftar langkah di kiri, layar aplikasi yang sesungguhnya di kanan (di HP: layar dulu). */
export function Solution() {
  const { ref, index, select } = useTour(tour.length);
  const active = tour[index];

  return (
    <Section id="solution" tone="surface">
      <SectionHeader {...header} singleLineTitle centerOnMobile />

      <Reveal className="mt-10 lg:mt-14">
        <div
          ref={ref}
          className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] lg:gap-10"
        >
          <ol className="flex flex-col">
            {tour.map((item, i) => {
              const selected = i === index;
              return (
                <li
                  key={item.label}
                  className={cn(
                    "border-l-2 pl-5 transition-colors",
                    selected ? "border-brand-orange" : "border-line",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-expanded={selected}
                    className={cn(
                      "flex min-h-12 w-full items-center py-2 text-left text-h3 transition-colors",
                      selected ? "text-brand-grey" : "text-brand-charcoal/70 hover:text-brand-grey",
                    )}
                  >
                    {item.label}
                  </button>
                  {selected && (
                    <div className="pb-5">
                      <p className="text-base leading-relaxed text-brand-charcoal">{item.body}</p>
                      <Link
                        href={item.href}
                        className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-brand-orange-deep hover:text-brand-grey"
                      >
                        {item.linkLabel}
                        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="flex flex-col gap-3 max-lg:order-first">
            <AppScreen image={active.image} alt={active.alt} />
            <p className="text-caption text-brand-charcoal">{sampleNote}</p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
