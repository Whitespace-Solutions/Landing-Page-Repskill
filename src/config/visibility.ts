/**
 * Saklar tampil/sembunyi fitur situs. Ubah ke `true` untuk menampilkan lagi.
 *
 * `showSuccessStories`: menu Success Stories (header & footer), section Success Stories di Home, tombol "Read Success Stories"
 * di CTA, dan sitemap. Halaman `/success-stories/` sendiri disembunyikan dengan nama folder
 * `src/app/(site)/_success-stories`; untuk menampilkannya lagi ganti nama folder itu jadi `success-stories`.
 *
 * `showClients`: section "Our Clients" (marquee logo) di Home.
 *
 * `showLegalLinks`: Terms of Service dan Privacy Policy di footer, dan Privacy Policy di dekat tombol kirim formulir.
 * Halamannya membalas 200 tapi berisi "Page not found" sampai teksnya diterbitkan di aplikasi, jadi buka dan baca dulu
 * sebelum mengubah ini ke `true`.
 */
export const showSuccessStories = false;
export const showClients = false;
export const showLegalLinks = false;
