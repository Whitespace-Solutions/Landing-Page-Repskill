const CLOSED_KEY = "language-offer-closed";

/**
 * Dijalankan sebelum halaman digambar, supaya pita bahasa langsung ada di tempatnya dan isi halaman tidak bergeser.
 * Tidak ada pengalihan otomatis: Google harus tetap bisa membaca kedua versi.
 */
export const languageOfferScript = `try{if(/^(id|in)\\b/i.test(navigator.language)&&!localStorage.getItem("${CLOSED_KEY}"))document.documentElement.dataset.offerId=""}catch{}`;

export function closeLanguageOffer() {
  delete document.documentElement.dataset.offerId;
  try {
    localStorage.setItem(CLOSED_KEY, "1");
  } catch {
    // Penyimpanan browser diblokir: pita hanya tertutup sampai halaman dimuat lagi
  }
}
