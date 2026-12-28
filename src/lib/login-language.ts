import type { Locale } from "@/components/locale";

/**
 * Halaman masuk aplikasi memakai bahasa halaman yang diklik. Aplikasi membaca bahasanya dari cookie `NEXT_LOCALE`.
 *
 * `Path=/login`, bukan `/`: browser mengirim cookie dengan path lebih panjang lebih dulu dan aplikasi memakai yang
 * terakhir, jadi bahasa yang sudah dipilih orang itu di aplikasi (path `/`) tetap menang. Dengan path `/`, cookie ini bisa
 * menutupi pilihannya, dan tombol EN/ID di aplikasi tidak bekerja lagi. Setelah masuk, bahasa mengikuti akunnya.
 */
export function setLoginLanguage(locale: Locale) {
  // Situs Inggris cukup menghapusnya: tanpa cookie, halaman masuk memakai Bahasa Inggris
  const maxAge = locale === "id" ? 365 * 24 * 60 * 60 : 0;
  document.cookie = `NEXT_LOCALE=id; Domain=.repskill.ai; Path=/login; Max-Age=${maxAge}; Secure; SameSite=Lax`;
}
