"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { EASE_SMOOTH } from "@/components/motion/animated-bar";
import { cn } from "@/lib/cn";
import { ExpandableMedia } from "./expandable-media";

export type TourStep = { label: string; image: StaticImageData; alt: string };

const STEP_MS = 4500;

/**
 * Langkah tur yang maju sendiri saat terlihat di layar, satu putaran saja. Berhenti begitu pengunjung memilih langkah;
 * tidak jalan saat "reduce motion".
 */
export function useTour(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || reduceMotion || !inView || count < 2) return;
    const id = setTimeout(() => {
      if (index === count - 1) setAuto(false);
      setIndex((index + 1) % count);
    }, STEP_MS);
    return () => clearTimeout(id);
  }, [auto, reduceMotion, inView, count, index]);

  const select = (i: number) => {
    setAuto(false);
    setIndex(i);
  };
  return { ref, index, select };
}

/**
 * Satu layar aplikasi dalam bingkai (16:10; di ponsel dipotong persegi dari kiri atas supaya teksnya terbaca). Klik = layar penuh.
 */
export function AppScreen({ image, alt }: Pick<TourStep, "image" | "alt">) {
  return (
    <ExpandableMedia
      label={alt}
      expanded={
        <Image
          src={image}
          alt={alt}
          className="h-auto max-h-full w-auto max-w-full rounded-card bg-white object-contain shadow-pop"
        />
      }
    >
      <div className="relative aspect-square overflow-hidden rounded-card border border-line bg-surface shadow-float sm:aspect-[16/10]">
        <AnimatePresence initial={false}>
          <motion.div
            key={image.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
          >
            <Image src={image} alt={alt} className="size-full object-cover object-left-top" />
          </motion.div>
        </AnimatePresence>
      </div>
    </ExpandableMedia>
  );
}

/** Layar aplikasi + tombol langkah di bawahnya (dipakai di tiap blok halaman fitur). */
export function ProductTour({ steps }: { steps: TourStep[] }) {
  const { ref, index, select } = useTour(steps.length);
  const step = steps[index];

  return (
    <div ref={ref} className="flex flex-col gap-3">
      <AppScreen image={step.image} alt={step.alt} />
      {steps.length > 1 && (
        <div className="flex flex-wrap gap-2 px-1 pb-1">
          {steps.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => select(i)}
              aria-pressed={i === index}
              className={cn(
                "min-h-11 rounded-button px-4 text-sm font-semibold transition-colors",
                i === index
                  ? "bg-brand-grey text-white"
                  : "text-brand-charcoal hover:bg-brand-grey/5 hover:text-brand-grey",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
