"use client";

import { useEffect, useRef, useState } from "react";
import type { AppScreenData } from "@/content/types";
import { cn } from "@/lib/cn";
import { AppScreen } from "./product-tour";

export type ScreenCard = { name: string; title: string; body: string; screen: AppScreenData };

/**
 * Dua layar aplikasi berjajar dengan nama fitur, judul bahasa biasa, dan satu kalimat. Di bawah `sm` digeser ke samping:
 * layar berikutnya mengintip dan titik di bawahnya menunjukkan (dan membuka) layar yang lain.
 */
export function ScreenPair({ cards, onDark = false }: { cards: ScreenCard[]; onDark?: boolean }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive([...list.children].indexOf(visible.target));
      },
      { root: list, threshold: 0.7 },
    );
    [...list.children].forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  // Menggeser daftarnya saja (bukan `scrollIntoView`, yang juga bisa menggeser halaman)
  const show = (i: number) => {
    const list = listRef.current;
    if (!list) return;
    const padding = parseFloat(getComputedStyle(list).paddingLeft);
    const left = list.children[i].getBoundingClientRect().left - list.getBoundingClientRect().left - padding;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="mt-5 lg:mt-7">
      <ul
        ref={listRef}
        className="grid gap-4 max-sm:-mx-5 max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:auto-cols-[84%] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:px-5 sm:grid-cols-2 lg:gap-6"
      >
        {cards.map(({ name, title, body, screen }) => (
          <li key={name} className="flex snap-start flex-col gap-4">
            <AppScreen {...screen} desktopFrom="lg" onDark={onDark} />
            <div className="flex flex-col gap-1">
              <span
                className={cn(
                  "text-caption font-semibold",
                  onDark ? "text-brand-amber" : "text-brand-orange-deep",
                )}
              >
                {name}
              </span>
              <h4 className="text-lg leading-snug font-bold">{title}</h4>
              <p
                className={cn(
                  "text-[15px] leading-relaxed text-pretty",
                  onDark ? "text-line" : "text-brand-charcoal",
                )}
              >
                {body}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-1 -mb-3 flex justify-center sm:hidden">
        {cards.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            onClick={() => show(i)}
            aria-label={`Show ${name}`}
            aria-current={i === active}
            className="flex size-11 items-center justify-center"
          >
            <span
              className={cn(
                "h-2 rounded-full transition-[width,background-color]",
                i === active ? "w-6 bg-brand-orange" : cn("w-2", onDark ? "bg-white/40" : "bg-brand-grey/25"),
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
