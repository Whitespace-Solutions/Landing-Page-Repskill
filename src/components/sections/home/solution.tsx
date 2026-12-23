import Link from "next/link";
import { AppScreen } from "@/components/mockups/product-tour";
import { Reveal } from "@/components/motion/reveal";
import { ArrowRight } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { solutionSection } from "@/content/home";
import { cn } from "@/lib/cn";

const { steps, sampleNote, ...header } = solutionSection;

/**
 * "How it works" di Home: empat langkah yang semuanya langsung terlihat (tanpa tab), tiap langkah satu panel dengan dua
 * layar aplikasi. Panel Practice gelap karena itulah pembeda produk. Di bawah `sm` dua layarnya digeser ke samping
 * (yang kedua mengintip), supaya halaman tidak kepanjangan.
 */
export function Solution() {
  return (
    <Section id="solution" tone="surface">
      <SectionHeader {...header} singleLineTitle centerOnMobile />

      <ol className="mt-10 flex flex-col gap-5 lg:mt-14 lg:gap-6">
        {steps.map((step, i) => {
          const dark = step.featured;
          return (
            <Reveal
              as="li"
              key={step.name}
              className={cn(
                "rounded-panel border p-5 sm:p-7 lg:p-8",
                dark ? "border-brand-grey bg-brand-grey text-white" : "border-line bg-white",
              )}
            >
              <div className="flex flex-col gap-x-10 gap-y-3 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex gap-4">
                  <span
                    className="flex size-10 flex-none items-center justify-center rounded-full bg-brand-amber text-lg font-bold text-brand-grey"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1 pt-1">
                    <h3 className="text-h3">{step.name}</h3>
                    <p
                      className={cn("max-w-[760px] text-pretty", dark ? "text-line" : "text-brand-charcoal")}
                    >
                      {step.body}
                    </p>
                  </div>
                </div>
                <Link
                  href={step.href}
                  className={cn(
                    "group inline-flex min-h-11 flex-none items-center gap-1.5 text-[15px] font-semibold max-lg:pl-14",
                    dark
                      ? "text-brand-amber hover:text-white"
                      : "text-brand-orange-deep hover:text-brand-grey",
                  )}
                >
                  {step.linkLabel}
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <ul className="mt-5 grid gap-4 max-sm:-mx-5 max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:auto-cols-[84%] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-2 sm:grid-cols-2 lg:mt-7 lg:gap-6">
                {step.screens.map(({ name, body, screen }) => (
                  <li key={name} className="flex snap-start flex-col gap-4">
                    <AppScreen {...screen} desktopFrom="lg" onDark={dark} />
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold">{name}</h4>
                      <p
                        className={cn(
                          "text-[15px] leading-relaxed text-pretty",
                          dark ? "text-line" : "text-brand-charcoal",
                        )}
                      >
                        {body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </ol>
      <p className="mt-5 text-caption text-brand-charcoal max-lg:text-center">{sampleNote}</p>
    </Section>
  );
}
