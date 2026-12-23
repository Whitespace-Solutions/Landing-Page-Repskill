"use client";

import { motion, useTransform } from "motion/react";
import type { Pointer } from "@/components/motion/parallax";
import { Wireframe } from "@/components/ui/wireframe";
import { cn } from "@/lib/cn";

/**
 * Inti ilustrasi hero: cahaya oranye berdenyut, ring orbit, dan wireframe oranye yang berputar pelan + "bernapas",
 * bergeser mengikuti kursor (parallax). `front` (opsional) tampil di depan wireframe, tidak ikut berputar, dan boleh
 * lebih tinggi dari lingkarannya (wadah ikut memanjang).
 * `children` = elemen yang melayang di sekelilingnya (posisi % dari wadah ini, pakai `Floating`).
 * Dipakai `HeroOrb` (Home, layar panggilan live) dan `ClientOrb` (Success Stories, logo klien). Dekoratif.
 */
export function Orb({
  mx,
  my,
  front,
  children,
}: Pointer & { front?: React.ReactNode; children?: React.ReactNode }) {
  const wx = useTransform(mx, (v) => v * 24);
  const wy = useTransform(my, (v) => v * 24);

  return (
    <div
      className="relative mx-auto mt-14 grid aspect-square w-full max-w-[270px] place-items-center sm:max-w-[380px] lg:mt-0 lg:ml-[6%] lg:aspect-auto lg:min-h-[clamp(340px,40vw,466px)] lg:w-[82%] lg:max-w-none"
      aria-hidden
    >
      <div className="absolute aspect-square w-4/5 rounded-full bg-orb-glow motion-safe:animate-orb-glow" />
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute h-auto w-full max-w-[460px] overflow-visible text-brand-orange opacity-60"
      >
        <circle cx="200" cy="200" r="194" stroke="currentColor" strokeOpacity={0.3} />
        <circle cx="200" cy="200" r="146" stroke="currentColor" strokeOpacity={0.2} />
        <ellipse cx="200" cy="200" rx="194" ry="70" stroke="currentColor" strokeOpacity={0.16} />
        <ellipse cx="200" cy="200" rx="70" ry="194" stroke="currentColor" strokeOpacity={0.16} />
      </svg>

      <motion.div
        className={cn(
          "relative z-1 [grid-area:1/1]",
          // Di belakang `front` wireframe dibesarkan supaya tetap terlihat di kiri-kanannya
          front ? "w-full max-w-[440px] opacity-45" : "w-[64%] sm:w-[min(72%,332px)]",
        )}
        style={{ x: wx, y: wy }}
      >
        <div className="motion-safe:animate-orb-spin">
          <div className="motion-safe:animate-orb-breathe">
            <Wireframe className="block h-auto w-full text-brand-orange" />
          </div>
        </div>
      </motion.div>
      {front && <div className="relative z-2 [grid-area:1/1]">{front}</div>}

      {children}
    </div>
  );
}
