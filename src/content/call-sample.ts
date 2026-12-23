/**
 * Contoh panggilan latihan di halaman Practice, dalam dua bahasa. Balasan Andi adalah rekaman asli dari aplikasi; kalimat
 * Rani naskah yang dibacakan suara AI. Hanya jeda diamnya yang dipendekkan. `at` = detik saat kalimatnya mulai terdengar.
 * Orang dan perusahaannya fiktif.
 */
export type CallLanguage = "en" | "id";

export const callSample: {
  intro: string;
  calls: {
    lang: CallLanguage;
    label: string;
    src: string;
    duration: number;
    lines: { who: "ai" | "rep"; at: number; text: string }[];
  }[];
} = {
  intro: "The buyer has a cheaper offer. Demo call in Repskill with two AI voices, pauses shortened.",
  calls: [
    {
      lang: "en",
      label: "English",
      src: "/audio/practice-call-en.mp3",
      duration: 31,
      lines: [
        { who: "rep", at: 0, text: "Morning, Andi! So, about the renewal, is there anything still holding you back?" },
        { who: "ai", at: 6.4, text: "Another vendor just came in 20% cheaper, so, that's on my mind." },
        { who: "rep", at: 11, text: "Yeah, that's fair. Do you know what's actually included in their price?" },
        { who: "ai", at: 15.4, text: "Not in detail yet, just that top-line number they mentioned." },
        { who: "rep", at: 19.2, text: "Okay, how about this? I'll put together a side-by-side," },
        { who: "rep", at: 22, text: "including what a late delivery would cost you." },
        { who: "rep", at: 23.7, text: "You can take that straight into your budget meeting." },
        { who: "ai", at: 27.1, text: "Hmm. If you can show me how that number's built, that might be useful." },
      ],
    },
    {
      lang: "id",
      label: "Bahasa Indonesia",
      src: "/audio/practice-call-id.mp3",
      duration: 35,
      lines: [
        { who: "rep", at: 0, text: "Pagi, Pak Andi! Soal perpanjangan kontraknya, masih ada yang jadi pertimbangan, Pak?" },
        { who: "ai", at: 6.3, text: "Ada, vendor lain baru kasih penawaran 20% lebih murah." },
        { who: "rep", at: 11, text: "Oh iya, wajar kok, Pak. Boleh tahu nggak, yang mereka tawarkan itu sudah termasuk apa aja?" },
        { who: "ai", at: 17.8, text: "Platformnya mirip, fitur inti sama, dan sudah termasuk onboarding juga." },
        { who: "rep", at: 23.2, text: "Gini, Pak, saya bikinin perbandingannya ya," },
        { who: "rep", at: 26.6, text: "termasuk biaya kalau pengirimannya telat." },
        { who: "rep", at: 29, text: "Jadi bisa langsung Bapak bawa ke rapat." },
        { who: "ai", at: 31.8, text: "Itu menarik, kalau jelas hitungannya." },
      ],
    },
  ],
};
