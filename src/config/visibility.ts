/**
 * Saklar tampil/sembunyi fitur situs. Ubah ke `true` untuk menampilkan lagi.
 *
 * `showSuccessStories`: menu Success Stories (header & footer), section Success Stories di Home, tombol "Read Success Stories"
 * di CTA, dan sitemap. Halaman `/success-stories/` sendiri disembunyikan dengan nama folder
 * `src/app/(site)/_success-stories`; untuk menampilkannya lagi ganti nama folder itu jadi `success-stories`.
 *
 * `showClients`: section "Our Clients" (marquee logo) di Home.
 *
 * `showLegalLinks`: link Terms of Service dan Privacy Policy di footer. Teksnya dimiliki aplikasi (`app.repskill.ai/terms`,
 * `/privacy`, diisi di `frontend/src/content/legal.ts` repo aplikasi); halaman itu 404 sampai teksnya diterbitkan. Ubah ke `true`
 * hanya SETELAH kedua dokumen terbit di aplikasi.
 */
export const showSuccessStories = false;
export const showClients = false;
export const showLegalLinks = false;
