"use client";

import { motion } from "motion/react";
import { flushSync } from "react-dom";
import { useLocale } from "@/components/locale";
import { showLegalLinks } from "@/config/visibility";
import { idFooterNav } from "@/content/id/navigation";
import { siteFooterNav } from "@/content/navigation";
import { cn } from "@/lib/cn";

const control =
  "rounded-button border text-base text-brand-grey transition-colors outline-none placeholder:text-brand-charcoal/60 focus:ring-2";
const controlState = (error?: string) =>
  error
    ? "border-brand-orange-deep focus:ring-brand-orange/20"
    : "border-line focus:border-brand-grey focus:ring-brand-amber/40";

/** Tampilkan error, lalu pindahkan fokus ke kolom pertama yang salah (labelnya memuat pesan error, jadi ikut terbaca). */
export function showErrors(form: HTMLFormElement, show: () => void) {
  flushSync(show);
  form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
}

const focusOnMount = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

const words = {
  en: { optional: "(optional)", select: "Select…", sending: "Sending…" },
  id: { optional: "(opsional)", select: "Pilih…", sending: "Mengirim…" },
} as const;

/** Kata bawaan formulir sesuai bahasa halaman */
export const useFormWords = () => words[useLocale()];

type BaseProps = {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  /** Tampilkan "(optional)" di samping label */
  optional?: boolean;
  placeholder?: string;
};

function Label({ label, optional }: { label: string; optional?: boolean }) {
  const { optional: mark } = useFormWords();
  return (
    <span className="text-sm font-semibold text-brand-grey">
      {label} {optional && <span className="font-normal text-brand-charcoal">{mark}</span>}
    </span>
  );
}

function ErrorText({ error }: { error?: string }) {
  return error ? <span className="text-xs font-medium text-brand-orange-deep">{error}</span> : null;
}

/** Input satu baris dengan label dan pesan error. */
export function TextField({
  label,
  name,
  value,
  onChange,
  error,
  optional,
  placeholder,
  type = "text",
  autoComplete,
}: BaseProps & { type?: string; autoComplete?: string }) {
  return (
    <label className="flex flex-col gap-2">
      <Label label={label} optional={optional} />
      <input
        type={type}
        name={name}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={cn(control, "h-12 px-4", controlState(error))}
      />
      <ErrorText error={error} />
    </label>
  );
}

/** Textarea dengan label dan pesan error. */
export function TextAreaField({
  label,
  name,
  value,
  onChange,
  error,
  optional,
  placeholder,
  rows = 4,
}: BaseProps & { rows?: number }) {
  return (
    <label className="flex flex-col gap-2">
      <Label label={label} optional={optional} />
      <textarea
        name={name}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={cn(control, "resize-y px-4 py-3", controlState(error))}
      />
      <ErrorText error={error} />
    </label>
  );
}

/** Dropdown native dengan label, placeholder "Select…", dan ikon chevron. */
export function SelectField({
  label,
  name,
  value,
  onChange,
  error,
  optional,
  placeholder,
  options,
}: BaseProps & { options: readonly string[] }) {
  const { select } = useFormWords();
  return (
    <label className="flex flex-col gap-2">
      <Label label={label} optional={optional} />
      <span className="relative">
        <select
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          className={cn(
            control,
            "h-12 w-full appearance-none bg-white pr-11 pl-4 text-ellipsis",
            !value && "text-brand-charcoal/60",
            controlState(error),
          )}
        >
          <option value="" disabled>
            {placeholder ?? select}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-brand-grey">
              {option}
            </option>
          ))}
        </select>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-brand-charcoal"
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
      <ErrorText error={error} />
    </label>
  );
}

/** Pesan error kirim formulir (di atas tombol submit). */
export function FormError({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="alert"
      className="rounded-xl bg-brand-orange/10 px-4 py-3 text-sm font-medium text-brand-orange-deep"
    >
      {children}
    </p>
  );
}

/**
 * Baris di dekat tombol kirim: kalimat persetujuan dihubungi, lalu tautan Kebijakan Privasi. Tautannya ikut saklar yang sama
 * dengan footer (`showLegalLinks`), dan membuka tab baru supaya isian formulir tidak hilang.
 */
export function FormNote({ children }: { children?: string }) {
  const nav = useLocale() === "id" ? idFooterNav : siteFooterNav;
  const privacy = nav.legal.find((link) => link.href.endsWith("/privacy"));
  if (!children && !showLegalLinks) return null;
  return (
    <p className="text-caption text-brand-charcoal">
      {children}{" "}
      {showLegalLinks && privacy && (
        <a
          href={privacy.href}
          target="_blank"
          rel="noopener"
          className="font-semibold whitespace-nowrap underline underline-offset-4 hover:text-brand-grey"
        >
          {privacy.label}
        </a>
      )}
    </p>
  );
}

/** Tampilan sukses setelah formulir terkirim: centang amber + judul + teks. Fokus pindah ke judulnya. */
export function FormSuccess({
  title,
  body,
  className,
  children,
}: {
  title: string;
  body: string;
  className?: string;
  /** Aksi lanjutan di bawah teks, mis. tombol tambah ke kalender */
  children?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex flex-col items-center justify-center gap-5 text-center", className)}
    >
      <motion.span
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
        className="flex size-16 items-center justify-center rounded-full bg-brand-amber text-brand-grey"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M5 12l5 5L20 7" />
        </svg>
      </motion.span>
      <h2 ref={focusOnMount} tabIndex={-1} className="text-h3 outline-none">
        {title}
      </h2>
      <p className="text-brand-charcoal">{body}</p>
      {children}
    </motion.div>
  );
}
