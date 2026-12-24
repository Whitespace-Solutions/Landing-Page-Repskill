/**
 * Konten `/id/contoh-dialog-role-play-sales/`. Berguna tanpa membeli apa pun: dialog lengkap, alasan tiap jawaban, dan
 * lembar penilaian. Orang, perusahaan, dan angkanya fiktif; angkanya saling cocok (80 juta = 20% di bawah 100 juta).
 */
import type { CtaData, FaqData, PageHeroData } from "../types";
import { idPrimaryCta } from "./navigation";
import { idPages } from "./routes";
import { whatIsRepskill } from "./site";
import type { DialogueData, NumberedStepsData, ScorecardData, Topics } from "./types";

export const idDialoguePage = {
  metadata: {
    title: "Contoh Dialog Role Play Sales: Keberatan Harga",
    description:
      "Contoh dialog role play sales yang lengkap saat pembeli bilang harganya kemahalan, alasan setiap jawaban berhasil, dan lembar penilaian yang bisa dicetak.",
  },
  hero: {
    eyebrow: "Contoh role play",
    title: "Contoh dialog role play sales untuk keberatan harga",
    highlight: "keberatan harga",
    lead: "Saat calon pembeli bilang harganya kemahalan, jangan langsung memberi diskon: akui keberatannya, tanyakan ia membandingkan dengan apa, lalu kembali ke masalah yang ingin ia selesaikan. Di bawah ini ada satu dialog lengkap, alasan setiap jawabannya berhasil, dan lembar penilaian yang bisa Anda cetak untuk latihan tim.",
    primary: { label: "Buka Lembar Penilaian", href: "#lembar-penilaian" },
  } satisfies PageHeroData,
  dialogue: {
    eyebrow: "Dialog lengkap",
    title: "Bagaimana menjawab saat pembeli bilang harganya kemahalan?",
    lead: "Bacakan bergantian dengan suara. Satu orang menjadi Pak Hendra, satu orang menjadi Rini.",
    scene:
      "**Situasinya (fiktif):** Rini menjual kontrak perawatan mesin pendingin seharga Rp\u00a0100 juta setahun untuk tiga gudang. Pak Hendra adalah kepala operasional sebuah distributor makanan beku. Mereka sudah bertemu sekali, dan penawaran sudah dikirim.",
    buyer: "PAK HENDRA · PEMBELI",
    rep: "RINI · SALES",
    whyLabel: "Mengapa berhasil",
    turns: [
      {
        buyer:
          "Bu Rini, penawarannya sudah saya baca. Terus terang, harganya kemahalan. Vendor lain kasih 20% lebih murah.",
        rep: "Terima kasih sudah terus terang, Pak Hendra. Wajar kalau Bapak membandingkan. Boleh saya tahu, yang 20% lebih murah itu mencakup apa saja?",
        why: "Rini tidak membela harga dan tidak menawar. Ia mengakui keberatannya, lalu bertanya, karena kata mahal selalu berarti mahal dibandingkan sesuatu.",
      },
      {
        buyer: "Kurang lebih sama. Servis rutin tiga bulan sekali.",
        rep: "Baik, Pak. Kalau mesinnya rusak di luar jadwal servis, di penawaran itu teknisinya datang berapa lama?",
        why: "Pertanyaannya tentang hal yang bisa dicek. Rini tidak menjelekkan vendor lain, jadi Pak Hendra menemukan sendiri perbedaannya.",
      },
      {
        buyer: "Wah, itu belum saya cek. Sepertinya dihitung terpisah.",
        rep: "Minggu lalu Bapak cerita mesinnya sempat mati dua kali dalam sebulan. Kalau dihitung, barang yang rusak waktu itu nilainya berapa, Pak?",
        why: "Rini kembali ke masalah yang sudah diceritakan pembelinya sendiri. Angka yang keluar dari pembeli lebih dipercaya daripada angka dari sales.",
      },
      {
        buyer: "Sekitar empat puluh juta. Itu belum termasuk keluhan pelanggan.",
        rep: "Jadi dua kejadian itu saja sudah empat puluh juta. Selisih kami dengan vendor tadi dua puluh juta setahun, dan di dalamnya sudah ada teknisi darurat yang datang di hari yang sama. Menurut Bapak, mana yang lebih berat untuk operasional?",
        why: "Yang dibandingkan adalah selisih harga dengan kerugiannya, bukan dengan harga total. Setelah itu Rini bertanya, sehingga Pak Hendra yang menarik kesimpulan.",
      },
      {
        buyer: "Masuk akal. Tapi anggaran saya tahun ini tetap cuma delapan puluh juta.",
        rep: "Saya mengerti, Pak. Kalau begitu, kita mulai dari dua gudang yang mesinnya paling sering bermasalah, supaya masuk di delapan puluh juta. Gudang ketiga menyusul tahun depan. Apakah itu bisa Bapak terima?",
        why: "Rini menyesuaikan cakupannya, bukan memotong harga untuk cakupan yang sama. Harganya tetap dipercaya, dan pembeli tetap punya jalan keluar.",
      },
      {
        buyer: "Bisa saya pertimbangkan. Tapi direktur saya pasti menanyakan harganya juga.",
        rep: "Supaya mudah, saya buatkan ringkasan satu halaman: kerugian bulan lalu, cakupan dua gudang, dan biayanya. Saya kirim besok siang. Bisakah kita menelepon bertiga dengan direktur Bapak hari Kamis pukul sepuluh?",
        why: "Rini membantu pembeli menjelaskan kepada atasannya, lalu mengusulkan hari dan jam. Tanpa langkah berikutnya yang pasti, keberatan yang sama mudah muncul lagi.",
      },
      {
        buyer: "Kamis pukul sepuluh bisa. Kirim dulu ringkasannya.",
        rep: "Siap, Pak. Ringkasannya sampai besok siang, dan undangan untuk hari Kamis saya kirim sore ini.",
        why: "Rini mengulang kesepakatannya dengan jelas, jadi keduanya menutup telepon dengan catatan yang sama.",
      },
    ],
  } satisfies DialogueData,
  avoid: {
    eyebrow: "Yang perlu dihindari",
    title: "Jawaban apa yang sering membuat pembeli mundur?",
    items: [
      {
        title: "“Kalau begitu saya kasih diskon 10%, Pak”",
        body: "Diskon yang keluar sebelum ada pertanyaan memberi kesan harga pertama memang dibuat terlalu tinggi.",
      },
      {
        title: "“Ada harga, ada rupa, Pak”",
        body: "Kalimat ini membela harga tanpa memberi alasan. Pembeli tetap tidak tahu apa yang ia dapat.",
      },
      {
        title: "“Vendor itu sering bermasalah”",
        body: "Menjelekkan pesaing mengalihkan pembicaraan dan membuat pembeli membela pilihannya sendiri.",
      },
      {
        title: "“Baik, nanti saya kabari lagi”",
        body: "Tanpa hari dan jam yang disepakati, percakapannya berhenti dan pembeli hanya mengingat harganya.",
      },
    ],
  } satisfies Topics,
  practice: {
    eyebrow: "Latihan tim",
    title: "Bagaimana memakai dialog ini untuk latihan tim?",
    lead: "Cukup tiga orang: satu menjadi pembeli, satu menjadi sales, dan satu mengamati.",
    steps: [
      {
        title: "Bacakan sekali",
        body: "Bacakan dialognya apa adanya supaya semua orang mengenal urutannya.",
      },
      {
        title: "Ganti dengan produk Anda",
        body: "Ganti barang, harga, dan masalahnya dengan yang benar-benar dihadapi tim Anda.",
      },
      {
        title: "Ulangi tanpa naskah",
        body: "Pembeli boleh menyanggah dengan kata-katanya sendiri. Pengamat mengisi lembar penilaian.",
      },
      {
        title: "Perbaiki satu hal",
        body: "Pilih satu baris yang belum terpenuhi, lalu ulangi percakapannya sekali lagi.",
      },
    ],
  } satisfies NumberedStepsData,
  scorecard: {
    eyebrow: "Lembar penilaian",
    title: "Apa saja yang dinilai dalam role play ini?",
    lead: "Pengamat memberi tanda pada setiap baris segera setelah percakapan selesai.",
    print: "Cetak Lembar Ini",
    blanks: ["Nama sales", "Pengamat", "Tanggal"],
    columns: { criterion: "Yang dilakukan sales", yes: "Sudah", no: "Belum" },
    rows: [
      {
        criterion: "Mengakui keberatan sebelum menjawab",
        hint: "Contoh: “Wajar kalau Bapak membandingkan.”",
      },
      {
        criterion: "Bertanya dibandingkan dengan apa",
        hint: "Contoh: “Yang lebih murah itu mencakup apa saja?”",
      },
      {
        criterion: "Tidak langsung menawarkan diskon",
        hint: "Harga tidak berubah sebelum kebutuhannya jelas",
      },
      {
        criterion: "Tidak menjelekkan pesaing",
        hint: "Cukup bertanya tentang hal yang bisa dicek",
      },
      {
        criterion: "Kembali ke masalah yang diceritakan pembeli",
        hint: "Angka kerugiannya disebut oleh pembeli sendiri",
      },
      {
        criterion: "Membandingkan selisih harga dengan kerugiannya",
        hint: "Bukan membahas harga total",
      },
      {
        criterion: "Menyesuaikan cakupan, bukan memotong harga",
        hint: "Pembeli punya pilihan yang sesuai anggarannya",
      },
      {
        criterion: "Menyepakati hari dan jam berikutnya",
        hint: "Contoh: “Hari Kamis pukul sepuluh?”",
      },
    ],
    nextLabel: "Satu hal yang diperbaiki di latihan berikutnya",
  } satisfies ScorecardData,
  related: { eyebrow: "Baca juga", title: "Apa yang ingin Anda ketahui berikutnya?" },
  faq: {
    eyebrow: "Tanya jawab",
    title: "Pertanyaan tentang role play sales",
    items: [
      {
        question: "Apa itu role play sales?",
        answer:
          "Role play sales adalah latihan percakapan penjualan. Satu orang menjadi pembeli dan satu orang menjadi sales, supaya percakapan yang sulit bisa dicoba sebelum benar-benar terjadi.",
      },
      {
        question: "Berapa orang yang dibutuhkan?",
        answer:
          "Tiga orang paling mudah: pembeli, sales, dan pengamat yang mengisi lembar penilaian. Kalau hanya berdua, rekam percakapannya dengan izin keduanya, lalu isi lembarnya bersama-sama.",
      },
      {
        question: "Kapan diskon boleh diberikan?",
        answer:
          "Setelah pembeli mengakui manfaatnya dan memberi sesuatu sebagai gantinya, misalnya kontrak yang lebih panjang atau pembayaran di muka. Diskon tanpa imbalan membuat harga berikutnya sulit dipercaya.",
      },
      {
        question: "Apakah dialog ini bisa dipakai untuk produk lain?",
        answer:
          "Bisa. Ganti produknya, angkanya, dan nama perannya. Urutannya tetap sama: akui, tanyakan, kembali ke masalah, sesuaikan cakupan, lalu sepakati langkah berikutnya.",
      },
      whatIsRepskill,
    ],
  } satisfies FaqData,
  cta: {
    eyebrow: "Latihan dengan AI",
    title: "Latih percakapan ini dengan pelanggan AI",
    highlight: "pelanggan AI",
    body: "Di Repskill, AI berperan sebagai pembeli yang menyanggah dengan suara, lalu setiap panggilan yang dipimpin sales Anda dinilai.",
    primary: { label: "Lihat Cara Kerjanya", href: idPages.rolePlay.href },
    secondary: idPrimaryCta,
  } satisfies CtaData,
};
