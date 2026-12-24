/**
 * Konten `/id/cara-memilih-platform-pelatihan-sales/`. Daftar periksanya berlaku untuk platform mana pun: tanpa nama pesaing,
 * dan terang-terangan bahwa kami juga penjual.
 */
import capturePortrait from "@/assets/images/cta/capture-portrait.webp";
import type { CtaData, FaqData, PageHeroData } from "../types";
import { idPrimaryCta } from "./navigation";
import { idPages } from "./routes";
import { whatIsRepskill } from "./site";
import type { NumberedStepsData, Topics } from "./types";

export const idChoosingPage = {
  metadata: {
    title: "Cara Memilih Platform Pelatihan Sales: Daftar Periksa",
    description:
      "Enam pertanyaan sebelum membeli platform pelatihan sales: bahasa, suara, pengetahuan perusahaan, penilaian, akses rekaman, dan cara menghitung harga.",
  },
  hero: {
    eyebrow: "Panduan pembeli",
    title: "Cara memilih platform pelatihan sales untuk tim Anda",
    highlight: "platform pelatihan sales",
    lead: "Pilih platform pelatihan sales yang membuat tim Anda berlatih bicara dalam bahasa sehari-hari mereka, memakai pengetahuan perusahaan Anda sendiri, dan menjelaskan alasan di balik setiap penilaian. Repskill juga menjual platform seperti ini, jadi pakailah enam pertanyaan di bawah untuk menguji semua pilihan Anda, termasuk kami.",
  } satisfies PageHeroData,
  criteria: {
    eyebrow: "Daftar periksa",
    title: "Apa saja yang perlu ditanyakan sebelum membeli?",
    lead: "Setiap pertanyaan disertai hal yang bisa langsung Anda minta saat demo.",
    items: [
      {
        title: "Apakah bahasanya wajar?",
        body: "Sales berlatih dengan cara bicara yang nanti dipakai di depan pelanggan. Perhatikan sapaan Pak dan Bu, istilah sehari-hari, dan campuran bahasa Inggris.",
        ask: "Minta satu percakapan langsung dalam Bahasa Indonesia, bukan video.",
      },
      {
        title: "Apakah latihannya dengan suara?",
        body: "Menulis jawaban memberi waktu berpikir yang tidak ada saat bertemu pembeli. Berbicara melatih nada, jeda, dan jawaban spontan.",
        ask: "Coba sendiri selama lima menit, lalu sela pembicaraannya.",
      },
      {
        title: "Apakah memakai pengetahuan perusahaan Anda?",
        body: "Tanpa materi Anda, latihannya hanya membahas penjualan secara umum. Tanyakan juga siapa yang menyetujui materi sebelum dipakai AI.",
        ask: "Berikan satu dokumen, lalu tanyakan hal yang jawabannya hanya ada di sana.",
      },
      {
        title: "Bagaimana latihan dinilai?",
        body: "Angka tanpa alasan sulit dipakai untuk membimbing orang. Penilaian yang berguna menyebut kriterianya dan menunjuk bagian percakapan yang dimaksud.",
        ask: "Baca satu hasil latihan yang lengkap, lalu cek apakah Anda setuju.",
      },
      {
        title: "Siapa yang bisa membuka rekaman?",
        body: "Sales lebih berani mencoba kalau tahu siapa yang mendengarkan. Tanyakan pengaturan awalnya, siapa yang bisa mengubahnya, dan apakah sales diberi tahu.",
        ask: "Minta aturan aksesnya secara tertulis, termasuk akses staf penyedianya.",
      },
      {
        title: "Bagaimana harganya dihitung?",
        body: "Harga per orang, per perusahaan, dan per pemakaian menghasilkan tagihan yang berbeda saat tim Anda bertambah.",
        ask: "Hitung biaya setahun untuk tim sekarang dan untuk tim dua kali lipatnya, termasuk PPN.",
      },
    ],
  } satisfies Topics,
  trial: {
    eyebrow: "Uji coba",
    title: "Bagaimana menguji platform sebelum membeli?",
    lead: "Demo menunjukkan yang terbaik dari sebuah platform. Uji kecil menunjukkan apakah tim Anda akan memakainya.",
    steps: [
      {
        title: "Pilih satu situasi nyata",
        body: "Ambil satu percakapan yang sering gagal di tim Anda, misalnya keberatan harga.",
      },
      {
        title: "Ajak tiga orang mencoba",
        body: "Satu sales senior, satu sales baru, dan satu supervisor akan melihat hal yang berbeda.",
      },
      {
        title: "Pakai situasi yang sama",
        body: "Gunakan percakapan dan dokumen yang sama di setiap platform supaya hasilnya bisa dibandingkan.",
      },
      {
        title: "Tanyakan perubahannya",
        body: "Tanyakan apa yang akan mereka lakukan berbeda minggu depan. Kalau tidak ada, latihannya belum berguna.",
      },
    ],
  } satisfies NumberedStepsData,
  answers: {
    eyebrow: "Jawaban kami",
    title: "Bagaimana Repskill menjawab enam pertanyaan itu?",
    lead: "Bagian ini adalah jawaban penjual. Bacalah seperti itu, lalu uji sendiri saat demo.",
    items: [
      {
        title: "Bahasa",
        body: "Pelanggan AI berbicara dalam Bahasa Indonesia yang wajar atau dalam bahasa Inggris, dan dapat menyapa sales Anda dengan Pak atau Bu.",
      },
      {
        title: "Suara",
        body: "Latihannya adalah percakapan suara langsung, bukan kuis tertulis.",
      },
      {
        title: "Pengetahuan perusahaan",
        body: "AI memakai materi yang sudah disetujui pengelola konten Anda. Di obrolan, jawaban dari materi Anda menampilkan sumbernya.",
      },
      {
        title: "Penilaian",
        body: "Setiap panggilan yang dipimpin sales Anda dinilai. Kriterianya terlihat sebelum latihan dimulai, dan Anda dapat menambahkan kriteria sendiri.",
      },
      {
        title: "Rekaman",
        body: "Rekaman latihan bersifat pribadi sejak awal. Perusahaan dapat mengizinkan atasan mendengarkan, dan sales diberi tahu sebelum panggilan dimulai.",
      },
      {
        title: "Harga",
        body: "Satu harga untuk seluruh perusahaan tanpa batas jumlah anggota tim, dengan kredit untuk pekerjaan AI. Angkanya ada di halaman Harga.",
      },
    ],
  } satisfies Topics,
  related: { eyebrow: "Baca juga", title: "Apa yang ingin Anda ketahui berikutnya?" },
  faq: {
    eyebrow: "Tanya jawab",
    title: "Pertanyaan sebelum memilih",
    items: [
      {
        question: "Apakah panduan ini netral?",
        answer:
          "Enam pertanyaannya bisa dipakai untuk platform mana pun, dan kami tidak menyebut nama pesaing. Namun kami juga penjual, jadi jangan berhenti di jawaban kami. Uji sendiri semua pilihan Anda.",
      },
      {
        question: "Apa bedanya platform latihan sales dengan LMS?",
        answer:
          "LMS menyimpan materi dan mencatat siapa yang sudah menyelesaikannya. Platform latihan sales membuat orang berbicara, lalu memberi masukan. Sebagian platform, termasuk Repskill, menyediakan jalur belajar dan latihan bicara sekaligus.",
      },
      {
        question: "Siapa yang sebaiknya ikut memutuskan?",
        answer:
          "Pimpinan sales, satu supervisor yang akan memakainya setiap minggu, dan tim IT untuk urusan akses dan data. Ajak juga satu sales, karena dialah yang harus mau berlatih.",
      },
      {
        question: "Apa tanda sebuah platform kurang cocok?",
        answer:
          "Penyedianya hanya mau menunjukkan video, hasil latihannya tidak bisa dijelaskan, atau aturan akses rekamannya tidak tertulis.",
      },
      whatIsRepskill,
    ],
  } satisfies FaqData,
  cta: {
    eyebrow: "Uji sendiri",
    title: "Bawa enam pertanyaan ini ke demo kami",
    highlight: "enam pertanyaan ini",
    body: "Pilih satu situasi dari tim Anda, lalu nilai kami dengan daftar yang sama seperti penyedia lain.",
    primary: idPrimaryCta,
    secondary: { label: "Lihat Harga", href: idPages.pricing.href },
  } satisfies CtaData,
  ctaVisual: { image: capturePortrait, layout: "capture" as const },
};
