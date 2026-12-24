/**
 * Struktur navigasi situs — satu sumber untuk header, footer, dan sitemap.
 * Mengikuti sitemap baru (Oktober 2026).
 */
import type { FeatureIconName } from "@/components/ui/feature-icon";
import { contactEmail, siteConfig } from "@/config/site";
import { showSuccessStories } from "@/config/visibility";
import { guideRoutes } from "./guide";
import { idHref, idOnlyRoutes } from "./id/routes";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  /** Label kecil di atas judul, mis. "PRACTICE" */
  kicker?: string;
  /** Ikon di sub menu (lihat `FeatureIcon`) */
  icon?: FeatureIconName;
  /** Fitur di dalam halaman ini (tautan ke bagiannya), tampil sebagai daftar di menu Features */
  parts?: { label: string; href: string }[];
};

export type NavItem = NavLink & {
  children?: NavLink[];
  /** Tautan ringkasan di bagian bawah dropdown */
  overview?: NavLink;
  /** `row`: sub menu dropdown desktop berjajar ke samping (satu baris), bukan bertumpuk ke bawah */
  layout?: "row";
};

// Urutan baku alur produk: Capture → Learn → Practice → Reflect. Tiap anchor di `parts` harus sama dengan `id` section di features.ts.
export const features: NavLink[] = [
  {
    kicker: "CAPTURE",
    icon: "capture",
    label: "Capture Knowledge",
    href: "/features/capture-knowledge/",
    description: "Capture and structure the expertise of your best people.",
    parts: [
      { label: "Extraction Studio", href: "/features/capture-knowledge/#extraction-studio" },
      { label: "Add Content", href: "/features/capture-knowledge/#add-content" },
      { label: "Content Approval", href: "/features/capture-knowledge/#content-approval" },
    ],
  },
  {
    kicker: "LEARN",
    icon: "learn",
    label: "Learn Knowledge",
    href: "/features/learn-knowledge/",
    description: "Turn approved company knowledge into structured learning.",
    parts: [
      { label: "Knowledge Universe", href: "/features/learn-knowledge/#knowledge-universe" },
      { label: "AI Chat", href: "/features/learn-knowledge/#chat" },
      { label: "Learning Path", href: "/features/learn-knowledge/#learning-path" },
    ],
  },
  {
    kicker: "PRACTICE & REFLECT",
    icon: "practice",
    label: "Practice",
    href: "/features/practice/",
    description: "Role play real sales calls with AI, then reflect and improve.",
    parts: [
      { label: "AI Role Play", href: "/features/practice/#ai-role-play" },
      { label: "Reflection Studio", href: "/features/practice/#reflection-studio" },
      { label: "Team Dashboard", href: "/features/practice/#team-dashboard" },
    ],
  },
];

export const primaryCta: NavLink = { label: "Book Demo", href: "/book-demo/" };

/** Pesan lewat email, sengaja terpisah dari Book Demo (pilih jadwal di kalender). */
export const talkToUs: NavLink = { label: "Talk to Us", href: "/enterprise/#talk" };

/**
 * Login ke aplikasi Repskill. Alamatnya diatur lewat env `NEXT_PUBLIC_LOGIN_URL`
 * (GitHub: Settings → Secrets and variables → Actions → Variables → `LOGIN_URL`).
 */
export const loginLink: NavLink = {
  label: "Log in",
  href: process.env.NEXT_PUBLIC_LOGIN_URL || "https://app.repskill.ai/",
};

/** Dokumen hukum dimiliki aplikasi (satu sumber). Tampil di footer hanya bila `showLegalLinks` menyala. */
const appOrigin = new URL(loginLink.href).origin;
export const legalLinks: NavLink[] = [
  { label: "Terms of Service", href: `${appOrigin}/terms` },
  { label: "Privacy Policy", href: `${appOrigin}/privacy` },
];

export const mainNav: NavItem[] = [
  { label: "Features", href: "/features/", children: features, layout: "row" },
  // Tanpa dropdown: daftar klien tampil sebagai kartu di halaman /success-stories/. Disembunyikan lewat `showSuccessStories`.
  ...(showSuccessStories ? [{ label: "Success Stories", href: "/success-stories/" }] : []),
  { label: "Enterprise", href: "/enterprise/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "About Us", href: "/about/" },
  { label: "Guide", href: "/guide/" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  { title: "FEATURES", links: features },
  ...(showSuccessStories
    ? [{ title: "SUCCESS STORIES", links: [{ label: "All stories", href: "/success-stories/" }] }]
    : []),
  {
    title: "COMPANY",
    links: [
      { label: "About Us", href: "/about/" },
      { label: "Enterprise", href: "/enterprise/" },
      { label: "Pricing", href: "/pricing/" },
    ],
  },
  {
    title: "GET STARTED",
    links: [
      primaryCta,
      { label: "Guide", href: "/guide/" },
      loginLink,
      { label: contactEmail, href: `mailto:${contactEmail}` },
    ],
  },
];

/** Isi `SiteHeader` dalam satu bahasa. Versi Bahasa Indonesia: `src/content/id/navigation.ts`. */
export type HeaderNav = {
  home: NavLink;
  mainNav: NavItem[];
  primaryCta: NavLink;
  loginLink: NavLink;
  /** Teks untuk pembaca layar */
  labels: { main: string; openMenu: string; closeMenu: string };
};

export const headerNav: HeaderNav = {
  home: { label: "Repskill home", href: "/" },
  mainNav,
  primaryCta,
  loginLink,
  labels: { main: "Main", openMenu: "Open menu", closeMenu: "Close menu" },
};

/** Isi `SiteFooter` dalam satu bahasa */
export type FooterNav = {
  home: NavLink;
  tagline: string;
  groups: { title: string; links: NavLink[] }[];
  rights: string;
  legal: NavLink[];
};

export const siteFooterNav: FooterNav = {
  home: headerNav.home,
  tagline: siteConfig.tagline,
  groups: footerNav,
  rights: "All rights reserved.",
  legal: legalLinks,
};

/** Halaman yang ada dalam dua bahasa, alamat Inggrisnya; terjemahannya ada di `idHref(alamat)` */
export const translatedRoutes: string[] = [
  "/",
  ...features.map((f) => f.href),
  "/enterprise/",
  "/pricing/",
  "/about/",
  "/book-demo/",
  ...guideRoutes,
];

/** Semua URL statis untuk sitemap.xml. Halaman tiap success story ditambahkan di `src/app/sitemap.ts`. */
export const allRoutes: string[] = [
  ...translatedRoutes,
  ...(showSuccessStories ? ["/success-stories/"] : []),
  ...translatedRoutes.map(idHref),
  ...idOnlyRoutes,
];
