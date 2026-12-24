/** Konten `/id/`: apa itu Repskill, untuk siapa, dan lima langkahnya. */
import practiceReview from "@/assets/images/app/practice-review.webp";
import capturePortrait from "@/assets/images/cta/capture-portrait.webp";
import practicePortrait from "@/assets/images/cta/practice-portrait.webp";
import type { CtaData, FaqData, FeatureBlockData, PageHeroData, StepsData } from "../types";
import { idPrimaryCta } from "./navigation";
import { idPages } from "./routes";
import { idSite } from "./site";
import type { Topics } from "./types";

export const idHomePage = {
  /** Tanpa judul: beranda memakai judul bawaan layout (`idSite.title`), seperti Home versi Inggris */
  metadata: {
    description:
      "Repskill membantu tim sales berlatih menjual dengan AI, belajar dari pengetahuan perusahaan sendiri, dan mendapat masukan dari percakapan nyata.",
  },
  hero: {
    eyebrow: "Apa itu Repskill",
    title: "Latihan sales dengan AI untuk tim di Indonesia",
    highlight: "tim di Indonesia",
    lead: `${idSite.description} Platform ini dibuat untuk perusahaan yang ingin seluruh timnya belajar dan berlatih dari cara kerja sales terbaik mereka.`,
    primary: idPrimaryCta,
    secondary: { label: "Lihat Harga", href: idPages.pricing.href },
    visual: {
      type: "persona-scene",
      image: capturePortrait,
      quote: {
        badge: "AI",
        kicker: "PELANGGAN AI",
        role: "Direktur operasional · hemat bicara",
        parts: [
          { text: "Vendor lain lebih murah 20%. " },
          { text: "Kenapa saya harus pilih Anda?", highlight: true },
        ],
        quoted: true,
        footerLabel: "SARAN",
        tags: ["Akui dulu, lalu bertanya"],
      },
      popups: [
        { icon: "mic", label: "Latihan langsung", text: "Suara · Bahasa Indonesia", live: true },
        { icon: "path", label: "Jalur Belajar", text: "Sales baru · 2 dari 12 selesai" },
      ],
    },
  } satisfies PageHeroData,
  audience: {
    eyebrow: "Untuk siapa",
    title: "Siapa yang memakai Repskill?",
    lead: "Perusahaan dengan tim sales yang ingin semua orang menjual dengan cara yang sama baiknya, bukan hanya beberapa orang.",
    items: [
      {
        title: "Sales",
        body: "Mencoba percakapan yang sulit dengan suara sebelum bertemu calon pembeli yang sebenarnya.",
      },
      {
        title: "Supervisor dan manajer sales",
        body: "Melihat siapa yang sudah berlatih, bagaimana penilaiannya, dan siapa yang perlu dibantu minggu ini.",
      },
      {
        title: "Sales yang baru bergabung",
        body: "Mengikuti jalur belajar dengan materi, tes, dan role play yang dinilai, lengkap dengan tenggatnya.",
      },
      {
        title: "Pengelola konten",
        body: "Memeriksa dan menyetujui materi sebelum dipakai oleh tim dan oleh AI.",
      },
    ],
  } satisfies Topics,
  steps: {
    eyebrow: "Cara kerja",
    title: "Bagaimana cara kerja Repskill?",
    body: "Lima langkah yang berputar terus, dari pengetahuan orang terbaik Anda sampai kemampuan seluruh tim.",
    steps: [
      {
        name: "Kumpulkan",
        message:
          "AI mewawancarai sales terbaik Anda atau menyusun draf dari dokumen dan video yang sudah ada, lalu pengelola konten menyetujuinya.",
      },
      {
        name: "Pelajari",
        message:
          "Tim bertanya dan mendapat jawaban dari materi yang sudah disetujui, lengkap dengan sumbernya.",
      },
      {
        name: "Latih",
        message: "Sales berbicara langsung dengan AI yang berperan sebagai calon pembeli dan menyanggah.",
        tag: "AI Role Play",
        href: idPages.rolePlay.href,
      },
      {
        name: "Tinjau",
        message: "Rekaman pertemuan nyata diunggah untuk melihat kekuatan, kekurangan, dan momen pentingnya.",
      },
      {
        name: "Tingkatkan",
        message:
          "Titik lemah menjadi skenario latihan berikutnya, dan supervisor mengikuti perkembangan tim.",
      },
    ],
  } satisfies StepsData,
  review: {
    eyebrow: "Hasil latihan",
    title: "Apa yang didapat sales setelah berlatih?",
    body: "Setiap panggilan yang dipimpin sales Anda dinilai. Hasilnya menunjukkan apa yang perlu diperbaiki lebih dulu dan di bagian mana dalam percakapan hal itu terjadi.",
    points: [
      "Berlatih dengan suara, dalam Bahasa Indonesia atau Inggris",
      "Dinilai dengan kriteria penjualan yang jelas dan kriteria Anda sendiri",
      "Rekaman latihan bersifat pribadi sejak awal",
    ],
    link: { label: "Lihat cara kerja AI role play", href: idPages.rolePlay.href },
    visual: {
      type: "tour",
      steps: [
        {
          label: "Hasil latihan",
          image: practiceReview,
          alt: "Hasil latihan di Repskill: 4 dari 8 kriteria terpenuhi, yang perlu diperbaiki lebih dulu, dan waktu kejadiannya dalam percakapan.",
        },
      ],
    },
  } satisfies FeatureBlockData,
  related: { eyebrow: "Baca juga", title: "Apa yang ingin Anda ketahui berikutnya?" },
  faq: {
    eyebrow: "Tanya jawab",
    title: "Pertanyaan yang sering muncul",
    items: [
      {
        question: "Apakah Repskill bisa dipakai dalam Bahasa Indonesia?",
        answer:
          "Bisa. AI-nya berbicara dalam Bahasa Indonesia yang wajar atau dalam bahasa Inggris, dan aplikasinya tersedia dalam kedua bahasa.",
      },
      {
        question: "Apakah kami harus punya materi pelatihan dulu?",
        answer:
          "Tidak harus. AI dapat mewawancarai sales terbaik Anda dengan suara, lalu menyusun draf artikel dari jawaban mereka. Anda juga bisa mengunggah dokumen dan video yang sudah ada.",
      },
      {
        question: "Apakah atasan bisa mendengar rekaman latihan?",
        answer:
          "Secara bawaan tidak. Atasan melihat penilaian dan transkrip, sedangkan rekamannya tetap di tangan sales. Perusahaan dapat mengizinkan atasan mendengarkan, dan sales diberi tahu sebelum panggilan dimulai.",
      },
      {
        question: "Apakah pengetahuan perusahaan kami terpisah dari perusahaan lain?",
        answer:
          "Ya. Pengetahuan setiap perusahaan disimpan terpisah, dan perusahaan lain tidak bisa membukanya. Staf Repskill yang berwenang dapat masuk ke ruang kerja Anda untuk keperluan bantuan.",
      },
      {
        question: "Bagaimana harganya dihitung?",
        answer:
          "Satu harga untuk seluruh perusahaan tanpa batas jumlah anggota tim, dibayar bulanan atau tahunan. Angka terbarunya ada di halaman Harga.",
      },
    ],
  } satisfies FaqData,
  cta: {
    eyebrow: "Mulai",
    title: "Lihat Repskill bekerja untuk tim Anda",
    highlight: "tim Anda",
    body: "Jadwalkan demo singkat dan ceritakan bagaimana tim Anda menjual. Kami tunjukkan bagian yang paling berguna untuk situasi itu.",
    primary: idPrimaryCta,
    secondary: { label: "Lihat Harga", href: idPages.pricing.href },
  } satisfies CtaData,
  ctaVisual: { image: practicePortrait, layout: "practice" as const },
};
