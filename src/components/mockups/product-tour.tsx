"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EASE_SMOOTH } from "@/components/motion/animated-bar";
import type { AppScreenData, TourStep } from "@/content/types";
import { cn } from "@/lib/cn";
import { ExpandableMedia } from "./expandable-media";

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

/** Di bawah lebar ini dipakai gambar ponsel persegi. */
const PHONE_MEDIA = "(max-width: 639px)";

/**
 * Satu layar aplikasi dalam bingkai: 16:10, atau persegi di ponsel supaya teksnya terbaca (gambar `phone` bila ada,
 * selain itu `image` dipotong dari kiri atas). Klik = layar penuh.
 */
export function AppScreen({ image, phone, alt }: AppScreenData) {
  return (
    <ExpandableMedia
      label={alt}
      expanded={
        <picture className="contents">
          {phone && <source media={PHONE_MEDIA} srcSet={phone.src} />}
          <Image
            src={image}
            alt={alt}
            className="h-auto max-h-full w-auto max-w-full rounded-card bg-white object-contain shadow-pop"
          />
        </picture>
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
            <picture>
              {phone && <source media={PHONE_MEDIA} srcSet={phone.src} />}
              <Image src={image} alt={alt} className="size-full object-cover object-left-top" />
            </picture>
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
      <AppScreen {...step} />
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
