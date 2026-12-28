"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale";
import { setLoginLanguage } from "@/lib/login-language";

/** Tautan ke halaman masuk aplikasi, yang terbuka dalam bahasa halaman ini. */
export function LoginLink({ onClick, ...props }: React.ComponentProps<typeof Link>) {
  const locale = useLocale();
  return (
    <Link
      {...props}
      onClick={(event) => {
        setLoginLanguage(locale);
        onClick?.(event);
      }}
    />
  );
}
