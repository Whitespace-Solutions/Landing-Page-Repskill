"use client";

import { cn } from "@/lib/cn";

/** Tombol garis (gaya `outline` dari `ButtonLink`) yang membuka dialog cetak browser. */
export function PrintButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-button border-[1.5px] border-brand-grey bg-white px-6 py-4 text-base font-semibold text-brand-grey transition-colors duration-200 hover:bg-brand-grey hover:text-white active:translate-y-px",
        className,
      )}
    >
      {children}
    </button>
  );
}
