/**
 * Konten `/id/harga/`. Tidak ada angka harga di sini: semua angka datang dari daftar harga yang dipublikasikan, sama
 * dengan `/pricing/` (lihat `src/lib/public-pricing.ts`).
 */
import learnPortrait from "@/assets/images/cta/learn-portrait.webp";
import type { PlansText } from "../pricing";
import type { CtaData, FaqData } from "../types";
import { idPrimaryCta } from "./navigation";
import { idPages } from "./routes";
import { whatIsRepskill } from "./site";
import type { Topics } from "./types";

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
      cta: { label: "Hubungi Kami", href: "/enterprise/#talk" },
      notPublished: "Harga belum diterbitkan.",
      failed: "Harga tidak bisa dimuat: {reason}",
    },
    copy: {
      eyebrow: "Langganan",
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
        credits: "**{credits}** kredit per tahun, seperduabelasnya untuk setiap bulan",
        cta: "Pilih Tahunan",
      },
      saveYear: "Hemat Rp\u00a0{amount} setahun ({pct}%)",
      savePct: "Hemat {pct}%",
      note: "Harga belum termasuk PPN ({pct}%)",
      noteNoRate: "Harga belum termasuk PPN",
      addOn: {
        eyebrow: "Tambahan",
        title: "Perlu kredit lagi?",
        body: "Kredit masuk ke saldo Anda begitu pembayaran tercatat. Kredit tambahan tidak hangus setiap bulan dan tetap ada selama langganan Anda aktif.",
        rate: "Rp\u00a0{rate} per kredit",
        ctaLabel: "Beli {credits} kredit",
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
  credits: {
    eyebrow: "Kredit",
    title: "Untuk apa kredit dipakai?",
    lead: "Kredit membayar pekerjaan yang dilakukan AI. Jumlah yang terpakai mengikuti jenis dan lamanya pekerjaan.",
    items: [
      {
        title: "Role play dan wawancara dengan suara",
        body: "Panggilan suara langsung biasanya memakai kredit paling banyak. Panggilan yang lebih lama memakai lebih banyak daripada yang singkat.",
      },
      {
        title: "Jawaban di obrolan",
        body: "Setiap jawaban AI atas pertanyaan tim memakai kredit, biasanya lebih sedikit daripada panggilan suara.",
      },
      {
        title: "Analisis percakapan nyata",
        body: "Kredit dipakai saat AI meninjau rekaman pertemuan yang Anda unggah.",
      },
      {
        title: "Draf konten",
        body: "Kredit dipakai saat AI menyusun draf artikel dari bahan yang Anda berikan.",
      },
    ],
  } satisfies Topics,
  related: { eyebrow: "Baca juga", title: "Apa yang ingin Anda ketahui berikutnya?" },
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
      whatIsRepskill,
    ],
  } satisfies FaqData,
  cta: {
    eyebrow: "Mulai",
    title: "Hitung kebutuhan tim Anda bersama kami",
    highlight: "tim Anda",
    body: "Ceritakan jumlah sales dan rencana latihan Anda, dan kami bantu memilih paket yang sesuai.",
    primary: idPrimaryCta,
    secondary: { label: "Lihat Cara Kerja Role Play", href: idPages.rolePlay.href },
  } satisfies CtaData,
  ctaVisual: { image: learnPortrait, layout: "learn" as const },
};
