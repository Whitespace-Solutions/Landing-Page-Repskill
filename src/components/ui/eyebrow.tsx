import { cn } from "@/lib/cn";

/** Label kecil uppercase oranye tua di atas judul section. Di latar gelap warnanya diganti lewat `className`. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center text-eyebrow text-brand-orange-deep uppercase", className)}>
      {children}
    </span>
  );
}
