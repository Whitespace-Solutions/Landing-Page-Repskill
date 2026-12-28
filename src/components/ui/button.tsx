import Link from "next/link";
import { cn } from "@/lib/cn";

/** Warna tombol oranye, juga untuk `<button>` kirim formulir. Teksnya Shadow Grey: putih di atas oranye hanya 2,82:1. */
export const primaryButton =
  "bg-brand-orange text-brand-grey hover:bg-brand-orange-hover disabled:bg-brand-orange/60";

const variants = {
  primary: primaryButton,
  outline: "border-[1.5px] border-brand-grey bg-white text-brand-grey hover:bg-brand-grey hover:text-white",
  "outline-dark": "border border-white/20 bg-white/5 text-white hover:bg-white/15",
} as const;

const sizes = {
  md: "px-5 py-3 text-[15px]",
  lg: "px-6 py-4 text-base",
} as const;

type ButtonLinkProps = React.ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  withArrow?: boolean;
};

/** Tautan berbentuk tombol. Tujuan dengan `#bagian` memakai `<a>` biasa: `Link` tidak menggulir lagi bila alamatnya sudah sama. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const Anchor = (typeof props.href === "string" && props.href.includes("#") ? "a" : Link) as typeof Link;
  return (
    <Anchor
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-button font-semibold transition-colors duration-200 active:translate-y-px",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
      {withArrow && <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />}
    </Anchor>
  );
}

export function ArrowRight({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
