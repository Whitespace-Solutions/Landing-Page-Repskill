import { cn } from "@/lib/cn";

/** Centang polos untuk daftar fitur di kolom harga (tanpa lingkaran warna, supaya panel tetap tenang). */
export function PlanCheck({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("mt-0.5 flex-none text-brand-grey", className)}
      aria-hidden
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

/** Label di kanan nama paket: "Recommended". */
export function PlanTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-brand-orange/10 px-2.5 py-1.5 text-caption leading-none font-bold whitespace-nowrap text-brand-orange-deep">
      {children}
    </span>
  );
}
