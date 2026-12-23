"use client";

import { motion, type Variants } from "motion/react";
import { usePointerParallax } from "@/components/motion/parallax";
import { EASE_OUT } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RotatingWords } from "@/components/ui/rotating-words";
import { heroHeadline } from "@/content/home";
import { primaryCta } from "@/content/navigation";
import { CallSampleButton, useCallSample } from "./call-sample";
import { HeroOrb } from "./hero-orb";

const intro: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
};

export function Hero() {
  const { mx, my, handlers } = usePointerParallax();
  const sample = useCallSample();

  return (
    <section className="relative overflow-hidden bg-white" {...handlers}>
      {/* Aksen cahaya oranye blur tipis (7%) di pojok kanan atas */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 size-[360px] rounded-full bg-brand-orange opacity-7 blur-[100px] lg:-top-48 lg:-right-40 lg:size-[640px] lg:blur-[140px]"
        aria-hidden
      />
      <Container className="relative grid items-center gap-2 pt-14 pb-12 sm:pt-20 sm:pb-20 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-12 lg:pt-20 lg:pb-20">
        <motion.div
          variants={intro}
          initial="hidden"
          animate="show"
          // Mobile & tablet (satu kolom): teks rata tengah; mulai lg kembali rata kiri di samping orb
          className="mx-auto flex max-w-[820px] flex-col items-center gap-6 text-center lg:mx-0 lg:items-start lg:text-left"
        >
          <motion.div variants={rise}>
            <Eyebrow>AI-Powered Sales Capability Platform</Eyebrow>
          </motion.div>
          <motion.h1
            variants={rise}
            // Mobile: text-display-mobile (30–35px, ikut lebar layar) supaya pas dua baris "Make Sales" / "Expertise Scalable", termasuk kata
            // terpanjang yang bergantian; mulai sm ukuran display
            className="text-display-mobile text-balance sm:text-display"
            // Nama tetap untuk pembaca layar: "Make Sales Expertise Scalable" (kata pertama), tanpa ikut berganti
            aria-label={`${heroHeadline.lead} ${heroHeadline.lastWord} ${heroHeadline.rotatingWords[0]}`}
          >
            {heroHeadline.lead}{" "}
            {/* Di bawah sm selalu dua baris, juga di layar HP yang lebar (mis. landscape) */}
            <br className="sm:hidden" />
            <span className="whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">
              {heroHeadline.lastWord}{" "}
              {/* Lebar dikunci ke kata terpanjang; kata rata kiri di kotaknya supaya tidak ada celah setelah "Expertise" */}
              <RotatingWords words={heroHeadline.rotatingWords} className="text-left text-brand-orange" />
            </span>
          </motion.h1>
          <motion.p variants={rise} className="max-w-[620px] text-lead text-pretty text-brand-charcoal">
            Your reps practice real sales calls with an AI buyer, in Bahasa Indonesia or English, and see what
            to fix after every call.
          </motion.p>
          <motion.div
            variants={rise}
            className="mt-2 grid w-full max-w-[440px] grid-cols-2 gap-3 max-[359px]:grid-cols-1 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center lg:justify-start"
          >
            <ButtonLink
              href={primaryCta.href}
              size="lg"
              withArrow
              className="w-full px-3 text-sm whitespace-nowrap sm:w-auto sm:px-6 sm:text-base"
            >
              {primaryCta.label}
            </ButtonLink>
            <ButtonLink
              href="#solution"
              size="lg"
              variant="outline"
              className="w-full px-3 text-sm whitespace-nowrap sm:w-auto sm:px-6 sm:text-base"
            >
              Explore Repskill
            </ButtonLink>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT }}
        >
          <HeroOrb mx={mx} my={my} sample={sample} />
          <CallSampleButton sample={sample} />
        </motion.div>
      </Container>
    </section>
  );
}
