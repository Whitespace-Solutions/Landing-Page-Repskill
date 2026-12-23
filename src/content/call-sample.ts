/**
 * Contoh panggilan latihan di halaman Practice: rekaman asli dari aplikasi, dibuka oleh AI yang jadi pembeli. Hanya jeda
 * diamnya yang dipendekkan. `at` = detik saat kalimatnya mulai terdengar. Orang dan perusahaannya fiktif.
 */
export const callSample: {
  src: string;
  duration: number;
  intro: string;
  lines: { who: "ai" | "rep"; at: number; text: string }[];
} = {
  src: "/audio/practice-call.mp3",
  duration: 27,
  intro: "An AI buyer says another vendor is 20% cheaper. Recorded in Repskill, pauses shortened.",
  lines: [
    { who: "ai", at: 0, text: "Vendor lain baru masuk, harganya 20% lebih murah." },
    { who: "rep", at: 4.9, text: "Wajar, Pak. Boleh saya tahu, penawaran mereka sudah termasuk apa saja?" },
    { who: "ai", at: 10.8, text: "Paketnya mirip, modul inti dan support, nggak jauh beda." },
    { who: "rep", at: 15, text: "Saya siapkan perbandingannya, Pak, termasuk biaya kalau pengiriman telat." },
    { who: "rep", at: 19.9, text: "Angkanya bisa langsung Bapak bawa ke rapat." },
    { who: "ai", at: 23.3, text: "Kalau ada hitungan jelas yang bisa saya bawa, itu menarik." },
  ],
};
