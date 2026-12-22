/** Konfigurasi global situs. Ubah `url` saat domain final sudah ditentukan. */
export const siteConfig = {
  name: "Repskill",
  tagline: "Make Sales Expertise Scalable",
  description:
    "AI sales training for Indonesian teams. Reps practice real sales calls with an AI buyer in Bahasa Indonesia or English and see what to fix after every call.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://repskill.ai",
  locale: "en_US",
} as const;

/** Alamat kontak publik di footer dan data terstruktur. */
export const contactEmail = "help@repskill.ai";

/** Perusahaan di balik Repskill. */
export const companyName = "Whitespace Solutions";
