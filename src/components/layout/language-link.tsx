"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useOtherLanguageHref } from "@/components/locale";
import { otherLanguageHref } from "@/content/id/routes";
import { closeLanguageOffer } from "@/lib/language-offer";

const other = {
  en: { lang: "id", name: "Bahasa Indonesia", short: "ID" },
  id: { lang: "en", name: "English", short: "EN" },
} as const;

/** Tautan ke halaman yang sama dalam bahasa lainnya. `short` = dua huruf, untuk header. */
export function LanguageLink({
  short,
  className,
  onClick,
  children,
}: {
  short?: boolean;
  className?: string;
  onClick?: () => void;
  /** Teks tautan, bila bukan nama bahasanya */
  children?: React.ReactNode;
}) {
  const { lang, name, short: code } = other[useLocale()];
  const pathname = usePathname();
  const fixed = useOtherLanguageHref();
  const href = fixed ?? otherLanguageHref(pathname);
  return (
    <Link
      href={href}
      lang={lang}
      hrefLang={lang}
      onClick={(event) => {
        onClick?.();
        // Yang memilih Inggris sendiri tidak perlu ditawari Bahasa Indonesia lagi
        if (lang === "en") closeLanguageOffer();
        // Isi alamat setelah `?` (mis. paket yang dipilih di Harga) ikut ke bahasa lainnya
        if (!window.location.search || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        window.location.assign(href + window.location.search);
      }}
      aria-label={short ? `${code}, ${name}` : undefined}
      title={short ? name : undefined}
      className={className}
    >
      {children ?? (short ? code : name)}
    </Link>
  );
}
