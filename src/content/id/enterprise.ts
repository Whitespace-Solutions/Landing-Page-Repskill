/** Terjemahan `src/content/enterprise.ts`. Aturan klaim keamanannya sama: hanya yang benar-benar ada di aplikasi. */
import { contactEmail } from "@/config/site";
import type { EnterprisePage } from "../enterprise";
import { idPrimaryCta, idTalkToUs } from "./navigation";
import { idHref } from "./routes";
import { idScreens } from "./screens";

export const idEnterprisePage: EnterprisePage = {
  metadata: {
    title: "Enterprise: Solusi Pelatihan Sales AI Khusus Perusahaan Anda",
    description:
      "Repskill untuk organisasi sales besar: pengembangan khusus, penerapan yang didampingi, dan perjanjian pemeliharaan, dengan persetujuan konten, peran, dan data perusahaan yang terpisah.",
  },
  hero: {
    eyebrow: "Enterprise",
    title: "Repskill yang disesuaikan dengan perusahaan Anda",
    highlight: "perusahaan Anda",
    lead: "Untuk organisasi sales yang butuh lebih dari langganan biasa. Tim pembuat Repskill menyesuaikannya dengan proses Anda, menerapkannya bersama Anda, dan memeliharanya.",
    primary: idTalkToUs,
    secondary: { label: "Lihat Harga", href: idHref("/pricing/") },
    visual: { type: "screenshot", ...idScreens.teamRoleplays },
  },
  options: {
    eyebrow: "Dua cara bekerja sama",
    title: "Mulai dari yang standar atau yang khusus",
    lead: "Banyak perusahaan cukup dengan langganan biasa. Kalau Anda salah satunya, kami akan bilang apa adanya.",
    topic: "Topik",
    columns: ["Langganan", "Solusi khusus"],
    rows: [
      {
        label: "Cocok untuk",
        values: [
          "Tim yang siap memulai dengan platform apa adanya",
          "Perusahaan dengan proses, sistem, atau aturan sendiri",
        ],
      },
      {
        label: "Yang Anda dapat",
        values: ["Platform Repskill", "Platformnya, ditambah yang kami buat untuk Anda"],
      },
      {
        label: "Persiapan",
        values: [
          "Kami menyiapkan workspace Anda, lalu Anda mengisinya dengan panduan kami",
          "Kami merencanakan dan menjalankan penerapannya bersama Anda",
        ],
      },
      {
        label: "Harga",
        values: [
          "Harga bulanan atau tahunan, sesuai halaman Harga",
          "Biaya implementasi, lalu lisensi dan pemeliharaan",
        ],
      },
      {
        label: "Dukungan",
        values: [
          "Chat dan email, dengan dukungan prioritas di paket Tahunan",
          "Perjanjian pemeliharaan yang ditulis sesuai lingkup kerja Anda",
        ],
      },
    ],
  },
  build: {
    eyebrow: "Yang bisa kami buat",
    title: "Pekerjaan khusus dengan lingkup yang jelas sejak awal",
    items: [
      {
        title: "Integrasi dengan sistem Anda",
        body: "Hubungkan Repskill dengan CRM, HR, atau aplikasi laporan yang sudah Anda pakai. Kami memeriksa setiap sistem dulu, lalu memberi penawaran.",
      },
      {
        title: "Alur kerja Anda sendiri",
        body: "Tahap persetujuan, penugasan, dan laporan yang mengikuti susunan organisasi sales Anda.",
      },
      {
        title: "Pembeli dan penilaian Anda",
        body: "Skenario latihan, karakter pembeli, dan kriteria penilaian yang disiapkan dari panduan dan produk Anda.",
      },
      {
        title: "Penerapan dan konten",
        body: "Kami membantu mewawancarai sales terbaik Anda, memasukkan dokumen Anda, dan melatih orang yang akan mengelola Repskill.",
      },
    ],
  },
  process: {
    eyebrow: "Cara kerjanya",
    title: "Dari pembicaraan pertama sampai dipakai setiap hari",
    lead: "Anda menyetujui lingkup dan harganya sebelum pekerjaan dimulai.",
    steps: [
      { title: "Pengenalan", body: "Kami mempelajari proses sales, sistem, dan syarat keamanan Anda." },
      {
        title: "Lingkup dan penawaran",
        body: "Anda menerima lingkup kerja tertulis, jadwal, dan biaya implementasi.",
      },
      {
        title: "Pembuatan dan uji coba",
        body: "Kami membuatnya, mencobanya dengan satu tim, lalu memperbaiki yang mereka temukan.",
      },
      {
        title: "Penerapan dan pemeliharaan",
        body: "Semua tim mulai memakainya, dan kami memeliharanya sesuai perjanjian.",
      },
    ],
  },
  security: {
    eyebrow: "Kendali dan keamanan",
    title: "Yang akan ditanyakan tim IT Anda",
    lead: "Semua ini sudah ada di platform sekarang, di setiap paket.",
    items: [
      {
        title: "Data perusahaan terpisah",
        body: "Pengetahuan setiap perusahaan disimpan di tempatnya sendiri dan tidak pernah bercampur dengan milik perusahaan lain.",
      },
      {
        title: "Persetujuan sebelum dipakai AI",
        body: "Artikel dan berkas tidak dipakai dalam jawaban, role play, dan penilaian sampai disetujui.",
      },
      {
        title: "Peran dan akses folder",
        body: "Lima peran, ditambah folder yang bisa Anda batasi untuk kelompok atau orang tertentu.",
      },
      {
        title: "Cara masuk yang aman",
        body: "Masuk dengan Google atau Microsoft, atau dengan kata sandi dan pilihan verifikasi dua langkah.",
      },
      {
        title: "Catatan keputusan",
        body: "Persetujuan dan tindakan penting admin tercatat, lengkap dengan siapa yang melakukannya dan kapan.",
      },
      {
        title: "Cadangan data harian",
        body: "Basis data dicadangkan setiap hari, dengan satu salinan di lokasi terpisah.",
      },
    ],
  },
  faq: {
    eyebrow: "Tanya jawab",
    title: "Sebelum Anda menghubungi kami",
    items: [
      {
        question: "Bagaimana harga solusi khusus dihitung?",
        answer:
          "Ada biaya implementasi untuk lingkup yang disepakati, lalu biaya lisensi dan pemeliharaan. Anda menerima penawaran tertulis sebelum pekerjaan dimulai.",
      },
      {
        question: "Bisakah mulai dari langganan, lalu menambah pekerjaan khusus nanti?",
        answer:
          "Bisa. Konten, orang, dan riwayat latihan Anda tetap di workspace yang sama saat pekerjaan khusus ditambahkan.",
      },
      {
        question: "Apakah Repskill mau mengisi kuesioner keamanan kami?",
        answer:
          "Ya, kirim saja sebelum atau sesudah pembicaraan pertama. Kalau ada kebutuhan yang belum kami sediakan, kami sampaikan sebelum Anda menandatangani apa pun.",
      },
      {
        question: "Apakah pengetahuan kami terlihat oleh perusahaan lain?",
        answer:
          "Tidak. Setiap perusahaan punya penyimpanan pengetahuan terpisah, dan perusahaan lain tidak bisa membuka konten Anda. Staf Repskill yang berwenang bisa mengakses workspace untuk keperluan dukungan.",
      },
    ],
  },
  talk: {
    eyebrow: "Hubungi kami",
    title: "Ceritakan cara kerja tim sales Anda",
    highlight: "tim sales Anda",
    lead: "Tulis tentang proses, sistem, dan pertanyaan Anda. Kami membalas dengan apa yang sudah standar, apa yang perlu dibuat khusus, dan apa yang sebaiknya tidak dibuat.",
    demo: {
      text: "Ingin melihat produknya dulu?",
      link: { label: "Jadwalkan demo", href: idPrimaryCta.href },
    },
    form: {
      source: "repskill.ai/id/enterprise",
      type: "enterprise",
      subject: "Enterprise inquiry",
      fields: {
        name: "Nama Anda",
        email: "Email Kantor",
        company: "Perusahaan",
        message: "Apa yang Anda butuhkan?",
        messagePlaceholder: "Misalnya: 200 sales di 12 cabang, dan integrasi dengan CRM kami",
      },
      errors: {
        name: "Isi nama Anda.",
        email: "Isi email kantor yang benar.",
        company: "Isi nama perusahaan Anda.",
        message: "Tuliskan apa yang Anda butuhkan.",
        messageShort: "Ceritakan sedikit lebih lengkap.",
      },
      submit: "Kirim Pesan",
      consent: "Dengan mengirim formulir ini, Anda setuju dihubungi Repskill tentang permintaan ini.",
      success: {
        title: "Terima kasih. Pesan Anda sudah terkirim.",
        body: "Tim kami akan membalas ke email kantor Anda.",
      },
      error: `Pesan Anda belum terkirim. Coba lagi, atau kirim email ke ${contactEmail}.`,
    },
  },
};
