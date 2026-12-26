"use client";

import { usePointerParallax } from "@/components/motion/parallax";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RotatingWords } from "@/components/ui/rotating-words";
import { heroSection } from "@/content/home";
import { HeroOrb } from "./hero-orb";

/** Hero Home. Tanpa props = teks Inggris; `/id/` mengirim versinya sendiri. */
export function Hero(props: Partial<typeof heroSection>) {
  const { eyebrow, headline, lead, primary, exploreLabel, personas } = { ...heroSection, ...props };
  const { mx, my, handlers } = usePointerParallax();

  return (
    <section className="relative overflow-hidden bg-white" {...handlers}>
      {/* Aksen cahaya oranye blur tipis (7%) di pojok kanan atas */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 size-[360px] rounded-full bg-brand-orange opacity-7 blur-[100px] lg:-top-48 lg:-right-40 lg:size-[640px] lg:blur-[140px]"
        aria-hidden
      />
      <Container className="relative grid items-center gap-2 pt-14 pb-12 sm:pt-20 sm:pb-20 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-12 lg:pt-20 lg:pb-20">
        <div
          // Mobile & tablet (satu kolom): teks rata tengah; mulai lg kembali rata kiri di samping orb
          className="mx-auto flex max-w-[820px] flex-col items-center gap-6 text-center [--rise-delay:0.05s] [--rise-step:0.1s] lg:mx-0 lg:items-start lg:text-left"
        >
          <div className="rise-in">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1
            // Mobile: text-display-mobile (30–35px, ikut lebar layar) supaya pas dua baris "Make Sales" / "Expertise Scalable", termasuk kata
            // terpanjang yang bergantian; mulai sm ukuran display
            className="rise-in text-display-mobile text-balance sm:text-display"
            // Nama tetap untuk pembaca layar: "Make Sales Expertise Scalable" (kata pertama), tanpa ikut berganti
            aria-label={`${headline.lead} ${headline.lastWord} ${headline.rotatingWords[0]}`}
          >
            {headline.lead} {/* Di bawah sm selalu dua baris, juga di layar HP yang lebar (mis. landscape) */}
            <br className="sm:hidden" />
            <span className="whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
              {headline.lastWord}{" "}
              {/* Lebar dikunci ke kata terpanjang; kata rata kiri di kotaknya supaya tidak ada celah setelah "Expertise" */}
              <RotatingWords words={headline.rotatingWords} className="text-left text-brand-orange" />
            </span>
          </h1>
          <p className="rise-in max-w-[620px] text-lead text-pretty text-brand-charcoal">{lead}</p>
          <div className="rise-in mt-2 grid w-full max-w-[440px] grid-cols-2 gap-3 max-[359px]:grid-cols-1 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center lg:justify-start">
            <ButtonLink
              href={primary.href}
              size="lg"
              withArrow
              className="w-full px-3 text-sm whitespace-nowrap sm:w-auto sm:px-6 sm:text-base"
            >
              {primary.label}
            </ButtonLink>
            <ButtonLink
              href="#solution"
              size="lg"
              variant="outline"
              className="w-full px-3 text-sm whitespace-nowrap sm:w-auto sm:px-6 sm:text-base"
            >
              {exploreLabel}
            </ButtonLink>
          </div>
        </div>

        <div className="rise-in rise-in--grow [--rise-delay:0.2s]">
          <HeroOrb personas={personas} mx={mx} my={my} />
        </div>
      </Container>
    </section>
  );
}
