/**
 * Konten `/id/pricing/`: section dan urutannya sama dengan `/pricing/`. Tidak ada angka harga di sini: semua angka datang dari daftar harga yang dipublikasikan, sama
 * dengan `/pricing/` (lihat `src/lib/public-pricing.ts`).
 */
import learnPortrait from "@/assets/images/cta/learn-portrait.webp";
import type { ComparisonText, PlansText } from "../pricing";
import type { CtaData, FaqData } from "../types";
import { idPrimaryCta, idTalkToUs } from "./navigation";

export const idPricingPage = {
  metadata: {
    title: "Harga Software Pelatihan Sales AI dalam Rupiah",
    description:
      "Harga Repskill dalam rupiah: satu harga untuk seluruh perusahaan, bulanan atau tahunan, tanpa batas anggota tim. Lihat juga untuk apa kredit dipakai.",
  },
  hero: {
    eyebrow: "Harga",
    title: "Harga software pelatihan sales AI untuk seluruh perusahaan",
    highlight: "seluruh perusahaan",
    layout: "side" as const,
  },
  /** Kalimat jawaban di hero; `{…}` diisi angka dari daftar harga. Tanpa daftar harga dipakai `fallback`. */
  lead: {
    price:
      "Repskill berharga Rp\u00a0{monthly} per bulan bila dibayar bulanan, atau Rp\u00a0{annualPerMonth} per bulan bila dibayar tahunan (Rp\u00a0{annualTotal} setahun), belum termasuk PPN{ppn}.",
    fallback: "Repskill memakai harga berlangganan yang dibayar bulanan atau tahunan, belum termasuk PPN.",
    scope: "Satu harga itu berlaku untuk seluruh perusahaan, tanpa batas jumlah anggota tim.",
  },
  plans: {
    title: "Berapa harga langganan Repskill?",
    loadingLabel: "Memuat harga",
    unavailable: {
      title: "Harga untuk tim Anda",
      body: "Ceritakan tentang tim Anda, dan kami kirimkan harga terbarunya.",
      cta: idTalkToUs,
      notPublished: "Harga belum diterbitkan.",
      failed: {
        unreachable: "Harga tidak bisa dimuat: server tidak bisa dihubungi ({detail})",
        refused: "Harga tidak bisa dimuat: server menjawab {detail}",
        unexpected: "Harga tidak bisa dimuat: jawaban server tidak sesuai ({detail})",
      },
    },
    copy: {
      recommended: "Disarankan",
      currency: "Rp",
      period: "/bulan",
      monthly: {
        name: "Bulanan",
        billing: "Ditagih setiap bulan",
        credits: "**{credits}** kredit per bulan",
        cta: "Pilih Bulanan",
      },
      annual: {
        name: "Tahunan",
        billing: "ditagih setahun sekali",
        credits: "**{credits}** kredit per tahun, dibuka setiap bulan",
        cta: "Pilih Tahunan",
      },
      saveYear: "Hemat Rp\u00a0{amount} setahun ({pct}%)",
      savePct: "Hemat {pct}%",
      note: "Harga belum termasuk PPN ({pct}%)",
      noteNoRate: "Harga belum termasuk PPN",
      ctaHint: "Dimulai dengan pembicaraan singkat. Tanpa kartu kredit.",
      addOn: {
        title: "Perlu kredit lagi?",
        body: "Admin Anda bisa menambahnya di dalam aplikasi kapan saja. Kreditnya tetap ada selama langganan aktif.",
        rate: "Rp\u00a0{rate} per kredit",
        unit: "kredit",
      },
      thousands: ".",
      features: {
        "**Unlimited** team members": "Anggota tim **tanpa batas**",
        "Knowledge Universe & Learning Path": "Pustaka Pengetahuan & Jalur Belajar",
        "Role Play & Reflection Studio": "Role Play & Studio Refleksi",
        "Standard chat and email support": "Dukungan standar lewat chat dan email",
        "Everything in Monthly, plus:": "Semua yang ada di Bulanan, ditambah:",
        "Team Dashboard & usage analytics": "Dasbor Tim & analisis pemakaian",
        "Priority support & onboarding call": "Dukungan prioritas & panggilan orientasi",
      },
      href: idPrimaryCta.href,
    },
  } satisfies PlansText,
  comparison: {
    eyebrow: "Perbandingan",
    title: "Pelatihan biasa dan membangun kemampuan",
    lead: "Pelatihan membagikan informasi. Repskill membangun keterampilan yang terlihat dalam percakapan sales nyata.",
    topic: "Yang dibandingkan",
    columns: ["Pelatihan biasa", "Repskill"],
    rows: [
      { label: "Materi", values: ["Contoh dari pelatih", "Cara kerja sales terbaik Anda sendiri"] },
      { label: "Yang memeriksa", values: ["Pelatih", "Manajer konten Anda, sebelum dipakai siapa pun"] },
      {
        label: "Latihan",
        values: ["Role play dengan rekan kerja", "Panggilan suara dengan pembeli AI, kapan saja"],
      },
      {
        label: "Masukan",
        values: [
          "Umum, di akhir kelas",
          "Setelah setiap panggilan, dengan bagian mana yang perlu diperbaiki",
        ],
      },
      {
        label: "Pertemuan nyata",
        values: ["Tidak dibahas", "Unggah, lalu lihat yang perlu diperbaiki dulu"],
      },
      {
        label: "Setelah sesi",
        values: ["Selesai bersama kelasnya", "Sales terus berlatih, manajer melihat kemajuannya"],
      },
    ],
  } satisfies ComparisonText,
  faq: {
    eyebrow: "Tanya jawab",
    title: "Pertanyaan tentang harga",
    items: [
      {
        question: "Apakah harganya dihitung per orang?",
        answer:
          "Tidak. Harganya untuk seluruh perusahaan, dan Anda bisa menambah anggota tim sebanyak yang diperlukan.",
      },
      {
        question: "Apakah harga sudah termasuk PPN?",
        answer: "Belum. Semua harga di halaman ini belum termasuk PPN.",
      },
      {
        question: "Apa itu kredit?",
        answer:
          "Kredit membayar pekerjaan yang dilakukan AI, seperti jawaban di obrolan, role play, analisis panggilan, dan draf konten.",
      },
      {
        question: "Apa yang paling banyak memakai kredit?",
        answer:
          "Panggilan suara langsung, seperti role play dan wawancara dengan suara. Panggilan suara biasanya memakai lebih banyak kredit daripada jawaban di obrolan atau draf tertulis, dan panggilan yang panjang memakai lebih banyak daripada yang singkat.",
      },
      {
        question: "Apa yang terjadi kalau kredit habis?",
        answer:
          "AI berhenti sementara dan menampilkan alasannya. AI berjalan lagi begitu kredit ditambah. Materi dan hasil latihan Anda tetap tersimpan.",
      },
      {
        question: "Apakah kredit bisa hangus?",
        answer:
          "Kredit paket berlaku satu bulan, dan sisanya hangus di akhir bulan. Di paket Tahunan, seperduabelas jumlahnya dibuka setiap bulan. Kredit tambahan tidak hangus setiap bulan, tetapi berakhir saat langganan berakhir.",
      },
      {
        question: "Apakah ada pilihan untuk perusahaan yang butuh solusi khusus?",
        answer:
          "Ada. Solusi khusus memakai biaya implementasi, lalu biaya lisensi dan pemeliharaan. Anda menerima penawaran tertulis sebelum pekerjaan dimulai.",
      },
      {
        question: "Bagaimana cara memulai?",
        answer:
          "Pilih paket, lalu jadwalkan pembicaraan singkat. Kami menjawab pertanyaan Anda, menyiapkan ruang kerja, dan mengundang admin pertama Anda.",
      },
    ],
  } satisfies FaqData,
  cta: {
    eyebrow: "Mulai",
    title: "Belum yakin paket mana yang cocok?",
    highlight: "paket mana yang cocok?",
    body: "Ceritakan tim Anda. Kami beri tahu paket mana yang cukup, termasuk kalau Bulanan sudah cukup.",
    primary: idPrimaryCta,
  } satisfies CtaData,
  ctaVisual: { image: learnPortrait, layout: "learn" as const },
};
