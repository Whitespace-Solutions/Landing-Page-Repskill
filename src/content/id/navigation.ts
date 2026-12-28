/**
 * Menu dan footer halaman Bahasa Indonesia, susunannya sama dengan `src/content/navigation.ts`.
 * Nama fitur mengikuti nama di aplikasi saat bahasanya Indonesia (mis. Extraction Studio = Studio Ekstraksi).
 */
import { contactEmail } from "@/config/site";
import {
  features,
  legalLinks,
  loginLink as englishLogin,
  primaryCta as englishCta,
  talkToUs as englishTalk,
  type FooterNav,
  type HeaderNav,
  type NavLink,
} from "../navigation";
import { idHome, idHref, idPages } from "./routes";
import { idSite } from "./site";

export const idPrimaryCta: NavLink = { label: "Jadwalkan Demo", href: idHref(englishCta.href) };
export const idTalkToUs: NavLink = { label: "Hubungi Kami", href: idHref(englishTalk.href) };

const loginLink: NavLink = { label: "Masuk", href: englishLogin.href };
const home: NavLink = { label: "Beranda Repskill", href: idHome.href };
const enterprise: NavLink = { label: "Enterprise", href: idHref("/enterprise/") };
const pricing: NavLink = { label: "Harga", href: idHref("/pricing/") };
const about: NavLink = { label: "Tentang Kami", href: idHref("/about/") };
const guide: NavLink = { label: "Panduan", href: idHref("/guide/") };

/** Teks tiap fitur, urutannya sama dengan `features`; alamat, ikon, dan jangkarnya diambil dari sana. */
const featureTexts = [
  {
    kicker: "KUMPULKAN",
    label: "Kumpulkan Pengetahuan",
    description: "Kumpulkan dan susun keahlian orang-orang terbaik Anda.",
    parts: ["Studio Ekstraksi", "Tambah Konten", "Persetujuan Konten"],
  },
  {
    kicker: "PELAJARI",
    label: "Pelajari Pengetahuan",
    description: "Ubah pengetahuan perusahaan yang sudah disetujui menjadi bahan belajar yang terarah.",
    parts: ["Pustaka Pengetahuan", "Obrolan AI", "Jalur Belajar"],
  },
  {
    kicker: "LATIH & REFLEKSI",
    label: "Latihan",
    description: "Role play percakapan sales nyata dengan AI, lalu tinjau dan perbaiki.",
    parts: ["AI Role Play", "Studio Refleksi", "Dasbor Tim"],
  },
];

export const idFeatures: NavLink[] = features.map((feature, i) => ({
  ...feature,
  ...featureTexts[i],
  href: idHref(feature.href),
  parts: feature.parts?.map((part, j) => ({ label: featureTexts[i].parts[j], href: idHref(part.href) })),
}));

export const idHeaderNav: HeaderNav = {
  home,
  mainNav: [
    { label: "Fitur", href: "/id/features/", children: idFeatures, layout: "row" },
    enterprise,
    pricing,
    about,
    guide,
  ],
  primaryCta: idPrimaryCta,
  loginLink,
  labels: { main: "Menu utama", openMenu: "Buka menu", closeMenu: "Tutup menu" },
};

export const idFooterNav: FooterNav = {
  home,
  tagline: idSite.tagline,
  groups: [
    { title: "FITUR", links: idFeatures },
    { title: "PERUSAHAAN", links: [about, enterprise, pricing] },
    { title: "BACAAN", links: Object.values(idPages).map(({ label, href }) => ({ label, href })) },
    {
      title: "MULAI",
      links: [idPrimaryCta, guide, loginLink, { label: contactEmail, href: `mailto:${contactEmail}` }],
    },
  ],
  rights: "Hak cipta dilindungi.",
  legal: [
    { ...legalLinks[0], label: "Ketentuan Layanan" },
    { ...legalLinks[1], label: "Kebijakan Privasi" },
  ],
};
