/**
 * Kalimat baku tentang Repskill dalam Bahasa Indonesia. Dipakai sama persis di setiap halaman `/id` dan di data
 * terstruktur, supaya mesin pencari dan asisten AI selalu membaca penjelasan yang sama.
 */
export const idSite = {
  tagline: "Buat keahlian sales mudah dibagikan",
  title: "Repskill: Latihan Sales dengan AI untuk Tim di Indonesia",
  description:
    "Repskill adalah platform tempat tim sales di Indonesia berlatih menjual dengan AI, belajar dari pengetahuan perusahaannya sendiri, dan mendapat masukan dari percakapan penjualan yang nyata, dalam Bahasa Indonesia dan Inggris.",
  ogLocale: "id_ID",
} as const;

/** Butir tanya-jawab yang sama di setiap halaman `/id`. */
export const whatIsRepskill = {
  question: "Apa itu Repskill?",
  answer: `${idSite.description} Perusahaan mengumpulkan cara kerja sales terbaiknya, menyetujuinya, lalu memakainya sebagai bahan belajar dan latihan.`,
};
