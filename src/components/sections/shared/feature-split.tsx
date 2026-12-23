import { CallSample } from "@/components/mockups/call-sample";
import { Mockup } from "@/components/mockups/mockup";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ArrowRight } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section, type SectionTone } from "@/components/ui/section";
import type { FeatureBlockData } from "@/content/types";
import { cn } from "@/lib/cn";
import Link from "next/link";

type FeatureSplitProps = FeatureBlockData & {
  tone?: SectionTone;
  /** Visual di kiri (dipakai berselang-seling antar section) */
  reverse?: boolean;
  /** Eyebrow, judul, dan paragraf rata tengah di bawah `lg`; poin tetap rata kiri. Rata kiri mulai `lg`. */
  centerOnMobile?: boolean;
};

/** Pola "Split": teks + poin di satu sisi, mockup produk di sisi lain. */
export function FeatureSplit({
  id,
  eyebrow,
  title,
  body,
  points,
  link,
  visual,
  continued = false,
  callSample = false,
  tone = "white",
  reverse = false,
  centerOnMobile = false,
}: FeatureSplitProps) {
  // Rekaman layar & screenshot butuh ruang lebih: kolom visual lebih lebar dan bingkai panel lebih tipis.
  const isScreen = visual.type === "tour" || visual.type === "screenshot";
  return (
    // Blok lanjutan menempel ke blok sebelumnya: jarak antar blok = padding bawah blok sebelumnya saja.
    <Section id={id} tone={tone} containerClassName={cn(continued && "pt-0 lg:pt-0")}>
      <div
        className={cn(
          "grid items-center gap-12",
          isScreen
            ? cn(
                "lg:gap-14",
                // reverse = visual di kolom kiri, jadi kolom lebar ada di depan
                reverse
                  ? "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
                  : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]",
              )
            : "lg:grid-cols-2 lg:gap-20",
        )}
      >
        <div className={cn("flex flex-col gap-5", centerOnMobile && "items-center lg:items-stretch")}>
          <Reveal
            className={cn(
              "flex flex-col gap-5",
              centerOnMobile && "items-center text-center lg:items-start lg:text-left",
            )}
          >
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="text-h2 text-balance">{title}</h2>
            <p className="text-lead text-pretty text-brand-charcoal">{body}</p>
          </Reveal>
          {points && (
            <Stagger as="ul" className="mt-2 flex flex-col gap-3" stagger={0.08}>
              {points.map((point) => (
                <StaggerItem as="li" key={point} className="flex items-start gap-3 text-base text-brand-grey">
                  <span className="mt-0.5 flex size-5 flex-none items-center justify-center rounded-full bg-brand-amber text-brand-grey">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  {point}
                </StaggerItem>
              ))}
            </Stagger>
          )}
          {link && (
            <Reveal>
              <Link
                href={link.href}
                className="group mt-2 inline-flex items-center gap-2 font-semibold text-brand-orange hover:text-brand-grey"
              >
                {link.label}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.15} className={cn(reverse && "lg:order-first")}>
          <div
            className={cn(
              "rounded-panel",
              isScreen ? "p-2 sm:p-3" : "p-4 sm:p-8 lg:p-10",
              tone === "white" ? "bg-brand-linen" : "bg-white",
            )}
          >
            <Mockup data={visual} />
          </div>
          {callSample && <CallSample />}
        </Reveal>
      </div>
    </Section>
  );
}
