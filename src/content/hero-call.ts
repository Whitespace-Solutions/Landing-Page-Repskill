/**
 * Contoh panggilan latihan di hero Home: rekaman asli dari aplikasi (AI jadi pembeli), hanya jeda sebelum sales
 * menjawab yang dipendekkan. `at` = detik saat kalimatnya mulai terdengar. Orang dan perusahaannya fiktif.
 */
export const heroCall: {
  src: string;
  duration: number;
  note: string;
  turns: { who: "ai" | "you"; at: number; text: string }[];
} = {
  src: "/audio/practice-call.mp3",
  duration: 37,
  note: "Recorded in Repskill, pauses shortened",
  turns: [
    {
      who: "you",
      at: 0,
      text: "Selamat pagi, Pak Andi. Soal perpanjangan kontrak, apa yang masih jadi pertimbangan?",
    },
    { who: "ai", at: 7.6, text: "Vendor lain baru masuk, harganya 20% lebih murah." },
    { who: "you", at: 12.6, text: "Wajar, Pak. Boleh saya tahu, penawaran mereka sudah termasuk apa saja?" },
    { who: "ai", at: 19.6, text: "Paketnya mirip, modul inti dan support, nggak jauh beda." },
    {
      who: "you",
      at: 24,
      text: "Saya siapkan perbandingannya, Pak, termasuk biaya kalau pengiriman telat. Angkanya bisa langsung Bapak bawa ke rapat.",
    },
    { who: "ai", at: 33.5, text: "Kalau ada hitungan jelas yang bisa saya bawa, itu menarik." },
  ],
};
