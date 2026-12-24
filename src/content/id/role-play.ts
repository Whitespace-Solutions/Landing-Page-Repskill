/** Konten `/id/ai-role-play-sales/`. */
import practiceReview from "@/assets/images/app/id/practice-review.webp";
import practiceScenario from "@/assets/images/app/id/practice-scenario.webp";
import learnPortrait from "@/assets/images/cta/learn-portrait.webp";
import practicePortrait from "@/assets/images/cta/practice-portrait.webp";
import type { CtaData, FaqData, FeatureBlockData, PageHeroData } from "../types";
import { idPrimaryCta } from "./navigation";
import { idHref, idPages } from "./routes";
import { whatIsRepskill } from "./site";
import type { NumberedStepsData, Topics } from "./types";

export const idRolePlayPage = {
  metadata: {
    title: "AI Role Play Sales dalam Bahasa Indonesia",
    description:
      "Cara kerja aplikasi latihan sales AI: sales berbicara langsung dengan AI sebagai calon pembeli, lalu melihat nilai dan yang perlu diperbaiki lebih dulu.",
  },
  hero: {
    eyebrow: "Aplikasi latihan sales AI",
    title: "AI role play sales dalam Bahasa Indonesia",
    highlight: "Bahasa Indonesia",
    lead: "AI role play sales adalah latihan percakapan penjualan dengan suara: AI berperan sebagai calon pembeli, dan sales Anda menjawabnya langsung. Di Repskill latihan ini berjalan dalam Bahasa Indonesia atau Inggris, dan setiap panggilan yang dipimpin sales Anda dinilai dengan kriteria yang jelas.",
    primary: idPrimaryCta,
    secondary: { label: "Baca Contoh Dialog", href: idPages.dialogue.href },
    visual: {
      type: "persona-scene",
      image: practicePortrait,
      quote: {
        badge: "AI",
        kicker: "PELANGGAN AI",
        role: "Perpanjangan kontrak · pernah kecewa",
        parts: [
          { text: "Tahun lalu kiriman tim Anda terlambat. " },
          { text: "Apa yang berbeda sekarang?", highlight: true },
        ],
        quoted: true,
        footerLabel: "SARAN",
        tags: ["Akui dulu, lalu bertanya"],
      },
      popups: [
        { icon: "mic", label: "Role play langsung", text: "Suara · Bahasa Indonesia", live: true },
        { icon: "chart", label: "Hasil sudah siap", text: "Pembukaan · 3 dari 4 terpenuhi" },
      ],
    },
  } satisfies PageHeroData,
  steps: {
    eyebrow: "Alur latihan",
    title: "Bagaimana satu latihan berjalan?",
    lead: "Dari rencana pertemuan sampai hasil latihan, semuanya ada di satu tempat.",
    steps: [
      {
        title: "Ceritakan pertemuannya",
        body: "Tulis situasinya dalam satu atau dua kalimat. AI mengisi calon pembelinya, tujuannya, dan pengaturan lainnya.",
      },
      {
        title: "Atur lawan bicaranya",
        body: "Pilih karakter, suasana hati, dan tujuan panggilan. Kriteria penilaiannya terlihat sebelum Anda mulai.",
      },
      {
        title: "Bicara langsung",
        body: "Sales berbicara dengan suara. Pelanggan AI menyanggah seperti pembeli sungguhan dan tetap pada perannya.",
      },
      {
        title: "Lihat hasilnya",
        body: "Setelah panggilan selesai, sales melihat penilaian, transkrip, dan yang perlu diperbaiki lebih dulu.",
      },
    ],
  } satisfies NumberedStepsData,
  modes: {
    eyebrow: "Dua mode",
    title: "Apa saja dua mode latihannya?",
    body: "Di mode pertama sales Anda yang menjual kepada AI. Di mode kedua perannya dibalik, jadi sales bisa mendengar cara lain menjawab keberatan yang sama.",
    points: [
      "AI jadi pelanggan: sales Anda memimpin panggilan, lalu panggilannya dinilai",
      "AI jadi sales: Anda berperan sebagai pelanggan dan menguji jawaban AI",
      "Penilaian hanya untuk panggilan yang dipimpin sales Anda",
    ],
    visual: {
      type: "tour",
      steps: [
        {
          label: "Mulai latihan",
          image: practiceScenario,
          alt: "Scenario Studio di Repskill: pilihan untuk menjual kepada pelanggan AI, atau berperan sebagai pelanggan dan menguji AI sebagai sales.",
        },
      ],
    },
  } satisfies FeatureBlockData,
  review: {
    eyebrow: "Hasil latihan",
    title: "Apa yang terlihat setelah latihan selesai?",
    body: "Hasilnya menunjukkan apa yang sudah baik, apa yang perlu diperbaiki lebih dulu, dan di menit ke berapa hal itu terjadi.",
    points: [
      "Kriteria yang sudah terpenuhi dan yang belum",
      "Transkrip lengkap percakapannya",
      "Yang perlu diperbaiki lebih dulu dan yang perlu dipertahankan",
      "Supervisor dapat membandingkannya dengan latihan sebelumnya",
    ],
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
  sample: {
    eyebrow: "Contoh percakapan",
    title: "Seperti apa percakapannya?",
    body: "Potongan ini adalah contoh yang kami tulis untuk halaman ini, bukan rekaman pelanggan. Orang dan situasinya fiktif.",
    points: [
      "Pelanggan AI membuka dengan keberatan soal anggaran",
      "Sales bertanya dulu sebelum membahas harga",
      "Percakapan berakhir dengan waktu yang disepakati",
    ],
    link: { label: "Baca contoh dialog yang lengkap", href: idPages.dialogue.href },
    visual: {
      type: "chat",
      title: "Contoh · Perpanjangan kontrak",
      meta: "Suara · Bahasa Indonesia",
      messages: [
        {
          side: "left",
          label: "PELANGGAN AI",
          text: "Anggaran kami dipotong tahun ini, Bu. Saya belum yakin bisa lanjut dengan paket yang sama.",
        },
        {
          side: "right",
          label: "SALES",
          text: "Saya mengerti, Pak. Dari yang sudah berjalan tahun ini, mana yang paling ingin Bapak pertahankan?",
        },
        {
          side: "left",
          label: "PELANGGAN AI",
          text: "Pelatihan untuk karyawan baru. Itu yang selalu ditanyakan direktur saya.",
        },
        {
          side: "right",
          label: "SALES",
          text: "Kalau begitu, kita mulai dari bagian itu dan hitung ulang cakupannya. Besok pukul sepuluh, apakah Bapak ada waktu?",
        },
      ],
      chips: [
        { text: "Menemukan prioritas pembeli", tone: "good" },
        { text: "Berikutnya: sebutkan hasil tahun ini", tone: "next" },
      ],
    },
  } satisfies FeatureBlockData,
  details: {
    eyebrow: "Sebelum mulai",
    title: "Apa yang perlu diketahui tim sebelum berlatih?",
    items: [
      {
        title: "AI mengenal materi Anda",
        body: "Pelanggan AI memakai materi perusahaan yang sudah disetujui, tetapi tidak mengetahui aturan penilaiannya.",
      },
      {
        title: "Sapaannya wajar",
        body: "Pelanggan AI berbicara dalam Bahasa Indonesia yang wajar dan dapat menyapa sales Anda dengan Pak atau Bu.",
      },
      {
        title: "Rekamannya pribadi",
        body: "Secara bawaan hanya sales itu sendiri yang bisa memutar rekamannya. Perusahaan dapat mengizinkan atasan mendengarkan, dan sales diberi tahu sebelum panggilan dimulai.",
      },
      {
        title: "Skenario bisa dipakai bersama",
        body: "Sales dapat membuat skenario sendiri atau memulai dari skenario yang sudah disetujui tim.",
      },
    ],
  } satisfies Topics,
  related: { eyebrow: "Baca juga", title: "Apa yang ingin Anda ketahui berikutnya?" },
  faq: {
    eyebrow: "Tanya jawab",
    title: "Pertanyaan tentang AI role play",
    items: [
      {
        question: "Apakah latihannya dengan suara atau teks?",
        answer:
          "Dengan suara. Sales berbicara langsung dengan pelanggan AI, seperti menelepon, bukan menjawab kuis tertulis.",
      },
      {
        question: "Siapa yang bisa melihat hasil latihan?",
        answer:
          "Sales melihat hasilnya sendiri. Supervisor dan admin dapat melihat penilaian dan transkripnya. Rekaman suaranya tetap pribadi, kecuali perusahaan mengizinkan atasan mendengarkan.",
      },
      {
        question: "Apakah penilaiannya bisa memakai standar perusahaan kami?",
        answer:
          "Bisa. Penilaian memakai kriteria penjualan yang jelas, ditambah kriteria yang Anda masukkan dari panduan penjualan perusahaan.",
      },
      {
        question: "Apakah pertemuan dengan pelanggan sungguhan juga bisa ditinjau?",
        answer:
          "Bisa. Unggah rekaman pertemuannya, lalu Repskill menunjukkan kekuatan, kekurangan, dan momen pentingnya. Titik lemahnya dapat menjadi skenario latihan berikutnya. Supervisor dan admin dapat membuka rekaman yang diunggah, dan setiap pembukaan dicatat.",
      },
      whatIsRepskill,
    ],
  } satisfies FaqData,
  cta: {
    eyebrow: "Mulai",
    title: "Coba satu percakapan yang sulit bersama kami",
    highlight: "percakapan yang sulit",
    body: "Bawa satu situasi yang sering dihadapi tim Anda, dan kami tunjukkan latihannya saat demo.",
    primary: idPrimaryCta,
    secondary: { label: "Lihat Harga", href: idHref("/pricing/") },
  } satisfies CtaData,
  ctaVisual: { image: learnPortrait, layout: "learn" as const },
};
