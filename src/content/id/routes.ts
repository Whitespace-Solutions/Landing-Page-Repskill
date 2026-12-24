/** Halaman Bahasa Indonesia: satu daftar untuk menu, footer, kartu "Baca juga", breadcrumb, dan sitemap. */
export type IdPage = { href: string; label: string; question: string };

export const idHome = { href: "/id/", label: "Beranda" };

export const idPages = {
  rolePlay: {
    href: "/id/ai-role-play-sales/",
    label: "AI Role Play",
    question: "Bagaimana cara kerja AI role play sales?",
  },
  dialogue: {
    href: "/id/contoh-dialog-role-play-sales/",
    label: "Contoh Dialog",
    question: "Seperti apa dialog role play untuk keberatan harga?",
  },
  pricing: {
    href: "/id/harga/",
    label: "Harga",
    question: "Berapa harga software pelatihan sales AI?",
  },
  choosing: {
    href: "/id/cara-memilih-platform-pelatihan-sales/",
    label: "Cara Memilih",
    question: "Bagaimana memilih platform pelatihan sales?",
  },
} satisfies Record<string, IdPage>;

export const idRoutes: string[] = [idHome.href, ...Object.values(idPages).map((page) => page.href)];
