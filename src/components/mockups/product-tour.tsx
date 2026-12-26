"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale } from "@/components/locale";
import { EASE_SMOOTH } from "@/components/motion/animated-bar";
import type { AppScreenData, TourStep } from "@/content/types";
import { cn } from "@/lib/cn";
import { ExpandableMedia } from "./expandable-media";

const STEP_MS = 6000;

const words = { en: { pause: "Stop the slideshow" }, id: { pause: "Hentikan pergantian gambar" } };

/** Tur hanya maju sendiri di layar lebar dengan mouse. Di ponsel dan tablet gambar yang berganti sendiri mengganggu (Baymard, NN/g). */
const AUTO_MEDIA = "(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const watchAuto = (onChange: () => void) => {
  const media = window.matchMedia(AUTO_MEDIA);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/**
 * Langkah tur yang maju sendiri saat terlihat di layar (`AUTO_MEDIA`), satu putaran saja. Berhenti begitu pengunjung memilih
 * langkah atau menekan tombol jeda, dan menunggu selama kursor atau fokus keyboard ada di `hold`.
 */
export function useTour(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const mayAuto = useSyncExternalStore(
    watchAuto,
    () => window.matchMedia(AUTO_MEDIA).matches,
    () => false,
  );
  const [index, setIndex] = useState(0);
  const [touring, setTouring] = useState(true);
  const [held, setHeld] = useState(false);
  const auto = touring && mayAuto && count > 1;
  const running = auto && inView && !held;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      if (index === count - 1) setTouring(false);
      setIndex((index + 1) % count);
    }, STEP_MS);
    return () => clearTimeout(id);
  }, [running, count, index]);

  const select = (i: number) => {
    setTouring(false);
    setIndex(i);
  };
  /** Dipasang di seluruh tur (teks dan gambar): tur menunggu selama orang sedang membaca atau fokus keyboard ada di dalamnya. */
  const hold = {
    // Gerakan, bukan `enter`: halaman yang di-scroll di bawah kursor yang diam tidak menghentikan tur.
    onPointerMove: (e: React.PointerEvent) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };
  return { ref, index, select, hold, auto, pause: () => setTouring(false) };
}

/** Di bawah lebar ini dipakai gambar ponsel persegi. */
const PHONE_MEDIA = "(max-width: 639px)";

/**
 * Satu layar aplikasi dalam bingkai: 16:10, atau persegi di ponsel supaya teksnya terbaca (gambar `phone` bila ada,
 * selain itu `image` dipotong dari kiri atas). Klik = layar penuh.
 */
export function AppScreen({
  next,
  onOpen,
  ...screen
}: AppScreenData & {
  /** Gambar yang tampil berikutnya bila tur maju sendiri: diunduh lebih dulu */
  next?: AppScreenData;
  /** Layar penuh dibuka: tur berhenti, supaya gambar yang sedang dilihat tidak berganti */
  onOpen?: () => void;
}) {
  // Gambar lama tetap tampil sampai yang baru selesai diunduh, jadi koneksi lambat tidak pernah memperlihatkan bingkai kosong
  const [shown, setShown] = useState<AppScreenData>(screen);
  const [ready, setReady] = useState<string[]>([]);
  if (shown.image.src !== screen.image.src && ready.includes(screen.image.src)) setShown(screen);
  const { image, phone, alt } = shown;
  const waiting = image.src === screen.image.src ? next : screen;
  const markReady = (src: string) => setReady((list) => (list.includes(src) ? list : [...list, src]));
  return (
    <ExpandableMedia
      label={alt}
      onOpen={onOpen}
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
        {waiting && (
          <picture key={waiting.image.src} className="pointer-events-none absolute inset-0 opacity-0">
            {waiting.phone && <source media={PHONE_MEDIA} srcSet={waiting.phone.src} />}
            <Image
              src={waiting.image}
              alt=""
              className="size-full object-cover"
              onLoad={() => markReady(waiting.image.src)}
              onError={() => markReady(waiting.image.src)}
            />
          </picture>
        )}
      </div>
    </ExpandableMedia>
  );
}

type TourButtonsProps = {
  labels: string[];
  /** Tombol yang aktif, dihitung dari `labels` */
  index: number;
  onSelect: (i: number) => void;
  /** Tur masih maju sendiri: tombol jeda tampil */
  auto: boolean;
  onPause: () => void;
  className?: string;
};

/** Tombol pemilih gambar di bawah layar aplikasi, dengan tombol jeda selama tur maju sendiri (WCAG 2.2.2). */
export function TourButtons({ labels, index, onSelect, auto, onPause, className }: TourButtonsProps) {
  const text = words[useLocale()];
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          onClick={() => onSelect(i)}
          aria-pressed={i === index}
          className={cn(
            "min-h-11 rounded-button px-4 text-sm font-semibold transition-colors",
            i === index
              ? "bg-brand-grey text-white"
              : "text-brand-charcoal hover:bg-brand-grey/5 hover:text-brand-grey",
          )}
        >
          {label}
        </button>
      ))}
      {auto && (
        <button
          type="button"
          onClick={onPause}
          aria-label={text.pause}
          title={text.pause}
          className="flex size-11 items-center justify-center rounded-button text-brand-charcoal transition-colors hover:bg-brand-grey/5 hover:text-brand-grey"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M8 5v14M16 5v14" />
          </svg>
        </button>
      )}
    </div>
  );
}

/** Layar aplikasi + tombol langkah di bawahnya (dipakai di tiap blok halaman fitur). */
export function ProductTour({ steps }: { steps: TourStep[] }) {
  const { ref, index, select, hold, auto, pause } = useTour(steps.length);

  return (
    <div ref={ref} {...hold} className="flex flex-col gap-3">
      <AppScreen {...steps[index]} next={auto ? steps[index + 1] : undefined} onOpen={pause} />
      {steps.length > 1 && (
        <TourButtons
          labels={steps.map((s) => s.label)}
          index={index}
          onSelect={select}
          auto={auto}
          onPause={pause}
          className="px-1 pb-1"
        />
      )}
    </div>
  );
}
