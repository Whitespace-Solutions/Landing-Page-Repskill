/**
 * Alamat halaman Bahasa Indonesia. Setiap halaman Inggris punya terjemahan di alamat yang sama dengan awalan `/id`
 * (`/pricing/` → `/id/pricing/`), jadi tautan ganti bahasa dan `hreflang` di sitemap mengikuti sendiri.
 */
export const idHref = (href: string) => (href.startsWith("/") ? `/id${href}` : href);

export type IdPage = { href: string; label: string; question: string; english: string };

export const idHome = { href: "/id/", label: "Beranda" };

/** Halaman 404 di bawah `/id/` (`src/app/id/tidak-ditemukan/`) */
const idNotFound = "/id/tidak-ditemukan/";

/**
 * Halaman yang hanya ada dalam Bahasa Indonesia: satu daftar untuk footer, kartu "Baca juga", breadcrumb, dan sitemap.
 * `english` = halaman Inggris yang paling dekat, dipakai tautan ganti bahasa.
 */
export const idPages = {
  rolePlay: {
    href: "/id/ai-role-play-sales/",
    label: "AI Role Play Sales",
    question: "Bagaimana cara kerja AI role play sales?",
    english: "/features/practice/",
  },
  dialogue: {
    href: "/id/contoh-dialog-role-play-sales/",
    label: "Contoh Dialog Role Play",
    question: "Seperti apa dialog role play untuk keberatan harga?",
    english: "/features/practice/",
  },
  choosing: {
    href: "/id/cara-memilih-platform-pelatihan-sales/",
    label: "Cara Memilih Platform",
    question: "Bagaimana memilih platform pelatihan sales?",
    english: "/",
  },
} satisfies Record<string, IdPage>;

export const idOnlyRoutes: string[] = Object.values(idPages).map((page) => page.href);

/** Halaman yang sama dalam bahasa lainnya. Kisah sukses dan halaman 404 tidak punya terjemahan, jadi dari sana ke beranda. */
export function otherLanguageHref(pathname: string): string {
  const path = pathname.replace(/\/*$/, "/");
  if (!path.startsWith("/id/"))
    return /^\/(success-stories|_not-found)\//.test(path) ? idHome.href : idHref(path);
  if (path === idNotFound) return "/";
  const idOnly = Object.values(idPages).find((page) => page.href === path);
  return idOnly?.english ?? path.slice("/id".length);
}
