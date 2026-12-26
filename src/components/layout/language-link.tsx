"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/locale";
import { otherLanguageHref } from "@/content/id/routes";

const other = {
  en: { lang: "id", name: "Bahasa Indonesia", short: "ID" },
  id: { lang: "en", name: "English", short: "EN" },
} as const;

/** Tautan ke halaman yang sama dalam bahasa lainnya. `short` = dua huruf, untuk header. */
export function LanguageLink({
  short,
  className,
  onClick,
}: {
  short?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const { lang, name, short: code } = other[useLocale()];
  const pathname = usePathname();
  return (
    <Link
      href={otherLanguageHref(pathname)}
      lang={lang}
      hrefLang={lang}
      onClick={onClick}
      aria-label={short ? `${code}, ${name}` : undefined}
      title={short ? name : undefined}
      className={className}
    >
      {short ? code : name}
    </Link>
  );
}
