"use client";

import { createContext, useContext, type ReactNode } from "react";

export type Locale = "en" | "id";

const LocaleContext = createContext<Locale>("en");

/** Bahasa teks bawaan komponen (menu, tombol layar penuh). Hanya dipasang di `src/app/id/layout.tsx`; tanpa ini Inggris. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export const useLocale = () => useContext(LocaleContext);
