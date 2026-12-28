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

const words = {
  en: { pause: "Pause the slideshow", play: "Play the slideshow" },
  id: { pause: "Jeda pergantian gambar", play: "Putar gambar bergantian" },
};

/** Tur hanya maju sendiri di layar lebar dengan mouse. Di ponsel dan tablet gambar yang berganti sendiri mengganggu (Baymard, NN/g). */
const AUTO_MEDIA = "(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const watchAuto = (onChange: () => void) => {
  const media = window.matchMedia(AUTO_MEDIA);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/**
 * Langkah tur yang maju sendiri saat terlihat di layar (`AUTO_MEDIA`).
 * - `once`: awalnya, satu putaran saja, dan menunggu selama kursor atau fokus keyboard ada di `hold`.
 * - `paused`: sesudah satu putaran, atau begitu pengunjung memilih langkah atau menekan tombol jeda.
 * - `playing`: pengunjung menekan tombol putar. Terus berputar walau kursor atau fokus tombol masih di sana, sampai dijeda
 *   lagi atau fokus pindah ke isi tur (yang sedang difokus akan hilang bila gambarnya berganti).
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
  const [mode, setMode] = useState<"once" | "paused" | "playing">("once");
  const [held, setHeld] = useState(false);
  const auto = mayAuto && count > 1;
  const running = auto && inView && (mode === "playing" || (mode === "once" && !held));
  const next = (index + 1) % count;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      if (mode === "once" && next === 0) setMode("paused");
      setIndex(next);
    }, STEP_MS);
    return () => clearTimeout(id);
  }, [running, mode, next]);

  const select = (i: number) => {
    setMode("paused");
    setIndex(i);
  };
  const pause = () => setMode("paused");
  const paused = mode === "paused";
  /** Putar langsung pindah ke gambar berikutnya, supaya terlihat bahwa tombolnya bekerja. */
  const toggle = () => {
    if (!paused) return pause();
    setMode("playing");
    setIndex(next);
  };
  /** Dipasang di seluruh tur (teks dan gambar): tur menunggu selama orang sedang membaca atau fokus keyboard ada di dalamnya. */
  const hold = {
    // Gerakan, bukan `enter`: halaman yang di-scroll di bawah kursor yang diam tidak menghentikan tur.
    onPointerMove: (e: React.PointerEvent) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: (e: React.FocusEvent) => {
      setHeld(true);
      if (mode === "playing" && !(e.target as Element).closest("[data-tour-toggle]")) pause();
    },
    onBlur: () => setHeld(false),
  };
  return { ref, index, next, select, hold, auto, paused, pause, toggle };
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
  /** Tur boleh maju sendiri di perangkat ini: tombol jeda/putar tampil */
  auto: boolean;
  paused: boolean;
  onToggle: () => void;
  className?: string;
};

/** Tombol pemilih gambar di bawah layar aplikasi, dengan satu tombol jeda/putar bila tur boleh maju sendiri (WCAG 2.2.2). */
export function TourButtons({
  labels,
  index,
  onSelect,
  auto,
  paused,
  onToggle,
  className,
}: TourButtonsProps) {
  const text = words[useLocale()];
  const action = paused ? text.play : text.pause;
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {/* Paling kiri: tempatnya tetap walau tombol di sebelahnya berganti */}
      {auto && (
        <button
          type="button"
          data-tour-toggle
          onClick={onToggle}
          aria-label={action}
          title={action}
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
            strokeLinejoin="round"
            aria-hidden
          >
            <path d={paused ? "M8 5l11 7-11 7z" : "M8 5v14M16 5v14"} />
          </svg>
        </button>
      )}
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
    </div>
  );
}

/** Layar aplikasi + tombol langkah di bawahnya (dipakai di tiap blok halaman fitur). */
export function ProductTour({ steps }: { steps: TourStep[] }) {
  const { ref, index, next, select, hold, auto, paused, pause, toggle } = useTour(steps.length);

  return (
    <div ref={ref} {...hold} className="flex flex-col gap-3">
      <AppScreen {...steps[index]} next={auto ? steps[next] : undefined} onOpen={pause} />
      {steps.length > 1 && (
        <TourButtons
          labels={steps.map((s) => s.label)}
          index={index}
          onSelect={select}
          auto={auto}
          paused={paused}
          onToggle={toggle}
          className="px-1 pb-1"
        />
      )}
    </div>
  );
}
