/** Menu dan footer halaman Bahasa Indonesia. Tujuan yang belum punya versi Indonesia ditandai "(Inggris)". */
import { contactEmail } from "@/config/site";
import {
  features,
  legalLinks,
  loginLink as englishLogin,
  primaryCta as englishCta,
  type FooterNav,
  type HeaderNav,
  type NavLink,
} from "../navigation";
import { idHome, idPages } from "./routes";

export const idPrimaryCta: NavLink = { label: "Jadwalkan Demo", href: englishCta.href };

const pageLinks: NavLink[] = Object.values(idPages).map(({ label, href }) => ({ label, href }));
const loginLink: NavLink = { label: "Masuk", href: englishLogin.href };
const home: NavLink = { label: "Beranda Repskill", href: idHome.href };

export const idHeaderNav: HeaderNav = {
  home,
  mainNav: pageLinks,
  primaryCta: idPrimaryCta,
  loginLink,
  labels: { main: "Menu utama", openMenu: "Buka menu", closeMenu: "Tutup menu" },
};

export const idFooterNav: FooterNav = {
  home,
  tagline: "Keahlian terbaik untuk seluruh tim",
  groups: [
    { title: "HALAMAN", links: pageLinks },
    { title: "FITUR (INGGRIS)", links: features.map(({ label, href }) => ({ label, href })) },
    {
      title: "MULAI",
      links: [
        idPrimaryCta,
        { label: "Panduan (Inggris)", href: "/guide/" },
        loginLink,
        { label: contactEmail, href: `mailto:${contactEmail}` },
      ],
    },
  ],
  rights: "Hak cipta dilindungi.",
  legal: [
    { ...legalLinks[0], label: "Ketentuan Layanan" },
    { ...legalLinks[1], label: "Kebijakan Privasi" },
  ],
  language: { label: "English", href: "/", lang: "en" },
};
