"use client";

import Link from "next/link";
import { AppScreen, TourButtons, useTour } from "@/components/mockups/product-tour";
import { Reveal } from "@/components/motion/reveal";
import { ArrowRight } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { solutionSection } from "@/content/home";
import { cn } from "@/lib/cn";

const tabId = (i: number) => `solution-tab-${i}`;
const panelId = (i: number) => `solution-panel-${i}`;

/**
 * Tur produk besar di Home, tepat di bawah hero: daftar langkah di kiri, layar aplikasi yang sesungguhnya di kanan. Di bawah
 * `lg` pembungkus kiri menjadi `contents`: empat langkah berjejer di atas gambar, penjelasannya di bawah gambar, jadi gambar
 * yang berganti selalu terlihat saat langkahnya ditekan.
 * Tiap langkah punya dua layar dengan tombol di bawahnya; tur maju dari layar ke layar, jadi kedelapannya lewat tanpa klik.
 * Teks keempat langkah selalu ada di HTML (yang tidak aktif `hidden`) supaya terbaca mesin pencari; gambar yang diunduh
 * hanya yang tampil dan satu berikutnya.
 */
export function Solution(props: Partial<typeof solutionSection>) {
  const { tour, sampleNote, ...header } = { ...solutionSection, ...props };
  // Satu urutan rata: langkah 1 layar 1, langkah 1 layar 2, langkah 2 layar 1, …
  const frames = tour.flatMap((item, step) => item.screens.map((screen, shot) => ({ step, shot, screen })));
  const { ref, index: frame, select, hold, auto, pause } = useTour(frames.length);
  const { step: index, shot, screen } = frames[frame];
  const firstFrame = (step: number) => frames.findIndex((f) => f.step === step);

  return (
    <Section id="solution" tone="surface">
      <SectionHeader {...header} singleLineTitle centerOnMobile />

      <Reveal className="mt-10 lg:mt-14">
        <div
          ref={ref}
          className="grid grid-cols-[repeat(4,auto)] items-start gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] lg:gap-10"
        >
          <div className="contents lg:flex lg:flex-col">
            {/* Isi tiap tab tampil tepat di bawah tombolnya, jadi tablist menunjuk tab-nya lewat aria-owns;
                `absolute` supaya elemen kosong ini tidak memakan satu kolom di bawah `lg`. */}
            <div
              role="tablist"
              className="absolute"
              aria-label={header.eyebrow}
              aria-orientation="vertical"
              aria-owns={tour.map((_, i) => tabId(i)).join(" ")}
            />
            {tour.map((item, i) => {
              const selected = i === index;
              return (
                <div
                  key={item.label}
                  className={cn(
                    "contents transition-colors lg:block lg:border-l-2 lg:pl-5",
                    selected ? "lg:border-brand-orange" : "lg:border-line",
                  )}
                >
                  <button
                    type="button"
                    role="tab"
                    id={tabId(i)}
                    aria-controls={panelId(i)}
                    aria-selected={selected}
                    onClick={() => select(firstFrame(i))}
                    className={cn(
                      "flex min-h-12 w-full items-center justify-center border-b-2 py-2 text-base font-bold transition-colors lg:justify-start lg:border-b-0 lg:text-left lg:text-h3",
                      selected
                        ? "border-brand-orange text-brand-grey"
                        : "border-line text-brand-charcoal/80 hover:text-brand-grey",
                    )}
                  >
                    {item.label}
                  </button>
                  <div
                    role="tabpanel"
                    id={panelId(i)}
                    aria-labelledby={tabId(i)}
                    hidden={!selected}
                    className="order-3 col-span-4 max-lg:mt-1 lg:pb-5"
                  >
                    <p className="text-base leading-relaxed text-brand-charcoal">{item.body}</p>
                    <Link
                      href={item.href}
                      className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-brand-orange-deep hover:text-brand-grey"
                    >
                      {item.linkLabel}
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div {...hold} className="flex min-w-0 flex-col gap-3 max-lg:order-2 max-lg:col-span-4">
            <AppScreen {...screen} next={auto ? frames[frame + 1]?.screen : undefined} />
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <TourButtons
                labels={tour[index].screens.map((s) => s.label)}
                index={shot}
                onSelect={(i) => select(firstFrame(index) + i)}
                auto={auto}
                onPause={pause}
              />
              <p className="text-caption text-brand-charcoal">{sampleNote}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
