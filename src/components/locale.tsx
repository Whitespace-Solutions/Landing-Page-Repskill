"use client";

import { createContext, useContext, type ReactNode } from "react";

export type Locale = "en" | "id";

type LocaleValue = { locale: Locale; otherHref?: string };

const LocaleContext = createContext<LocaleValue>({ locale: "en" });

/**
 * Bahasa teks bawaan komponen (menu, tombol layar penuh). Dipasang di `src/app/id/layout.tsx` dan di kedua halaman 404;
 * tanpa ini Inggris. `otherHref` = tujuan tautan ganti bahasa di 404, yang alamatnya tidak punya pasangan.
 */
export function LocaleProvider({ children, locale, otherHref }: LocaleValue & { children: ReactNode }) {
  return <LocaleContext value={{ locale, otherHref }}>{children}</LocaleContext>;
}

export const useLocale = () => useContext(LocaleContext).locale;

export const useOtherLanguageHref = () => useContext(LocaleContext).otherHref;
