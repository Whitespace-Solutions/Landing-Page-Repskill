"use client";

import { motion, type Variants } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Teks selalu terlihat di HTML yang dikirim, jadi bisa dibaca sebelum JavaScript siap (di HP lambat bedanya beberapa
 * detik). Setelah JavaScript siap, hanya elemen yang masih di bawah layar yang disembunyikan untuk muncul saat digulir;
 * yang sudah terlihat atau sudah terlewat tidak disentuh. Animasi layar pertama murni CSS (`rise-in` di globals.css).
 */
export function useWaitsBelowScreen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [waits, setWaits] = useState(false);
  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (ref.current.getBoundingClientRect().top >= window.innerHeight) setWaits(true);
  }, []);
  return [ref, waits] as const;
}

/** Diisi `<Stagger>`: apakah anak-anaknya sedang menunggu digulir. */
const StaggerWaits = createContext(false);

const riseTiming = (delay = 0, step = 0) =>
  ({ "--rise-delay": `${delay}s`, "--rise-step": `${step}s` }) as React.CSSProperties;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, transition: { duration: 0 } },
  // `delay` hanya disertakan bila diisi, supaya tidak menimpa delay dari `staggerChildren`.
  show: (delay?: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT, ...(delay ? { delay } : {}) },
  }),
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Elemen HTML yang dirender, default `div` */
  as?: "div" | "section" | "li" | "span" | "p" | "h1" | "h2" | "h3";
};

/** Fade + slide up saat elemen masuk viewport (sekali saja). */
export function Reveal({ children, className, delay, as = "div" }: RevealProps) {
  const Component = motion[as] as typeof motion.div;
  const [ref, waits] = useWaitsBelowScreen<HTMLDivElement>();
  return (
    <Component
      ref={ref}
      className={cn(className, !waits && "rise-in")}
      style={riseTiming(delay)}
      initial={false}
      animate={waits ? "hidden" : "show"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      custom={delay}
    >
      {children}
    </Component>
  );
}

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  /** Jeda antar anak dalam detik */
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol";
};

/** Container yang menganimasikan setiap `<StaggerItem>` di dalamnya secara berurutan. */
export function Stagger({ children, className, stagger = 0.08, delay = 0, as = "div" }: StaggerProps) {
  const Component = motion[as] as typeof motion.div;
  const [ref, waits] = useWaitsBelowScreen<HTMLDivElement>();
  return (
    <StaggerWaits.Provider value={waits}>
      <Component
        ref={ref}
        className={className}
        style={riseTiming(delay, stagger)}
        initial={false}
        animate={waits ? "hidden" : "show"}
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {children}
      </Component>
    </StaggerWaits.Provider>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Component = motion[as];
  const waits = useContext(StaggerWaits);
  return (
    <Component className={cn(className, !waits && "rise-in")} variants={fadeUp}>
      {children}
    </Component>
  );
}
