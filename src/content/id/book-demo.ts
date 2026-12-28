/** Terjemahan `src/content/book-demo.ts`. Kalender pemesanannya sama dengan versi Inggris. */
import { contactEmail } from "@/config/site";
import { bookDemoPage, type BookDemoPage } from "../book-demo";

export const idBookDemoPage: BookDemoPage = {
  metadata: {
    title: "Jadwalkan Demo",
    description: "Ceritakan sedikit tentang tim Anda, lalu pilih waktu yang cocok. Kurang dari satu menit.",
  },
  source: "repskill.ai/id/book-demo",
  eyebrow: "Jadwalkan Demo",
  title: "Mari bicara tentang\nkemampuan tim sales Anda",
  lead: "Ceritakan sedikit tentang tim Anda, lalu pilih waktu yang cocok. Kurang dari satu menit.",
  expectationsLabel: "YANG AKAN ANDA DAPATKAN",
  expectations: [
    "Pembicaraan tentang tim sales dan tujuan Anda",
    "Tur singkat fitur Kumpulkan Pengetahuan, Pelajari Pengetahuan, dan Latihan",
    "Saran pendekatan untuk organisasi Anda",
  ],
  form: {
    steps: ["Data Anda", "Tim Anda", "Pilih waktu"],
    /** `{n}` = langkah sekarang, `{total}` = jumlah langkah */
    progress: "Langkah {n} dari {total}",
    contact: {
      title: "Kenalkan diri Anda",
      email: "Email Kantor",
      firstName: "Nama Depan",
      lastName: "Nama Belakang",
      company: "Perusahaan",
      next: "Lanjut",
    },
    team: {
      title: "Tentang tim Anda",
      customerType: {
        label: "Siapa pelanggan utama Anda?",
        options: ["Perusahaan besar", "Usaha kecil dan menengah", "Perorangan"],
      },
      industry: {
        label: "Industri",
        options: [
          "Otomotif",
          "Properti",
          "Asuransi",
          "Kesehatan & alat medis",
          "Makanan & minuman",
          "Ritel & barang konsumen",
          "Jasa keuangan",
          "Lainnya",
        ],
      },
      reps: { label: "Jumlah sales", options: bookDemoPage.form.team.reps.options },
      source: {
        label: "Dari mana Anda mengenal kami?",
        options: [
          "Pencarian Google",
          "ChatGPT, Gemini, atau AI lain",
          "LinkedIn",
          "Instagram",
          "Teman atau rekan kerja",
          "Acara atau webinar",
          "Lainnya",
        ],
      },
      back: "Kembali",
      submit: "Minta Demo",
    },
    errors: {
      email: "Isi email kantor yang benar.",
      firstName: "Isi nama depan Anda.",
      lastName: "Isi nama belakang Anda.",
      company: "Isi nama perusahaan Anda.",
      customerType: "Pilih pelanggan utama Anda.",
      industry: "Pilih industri Anda.",
      reps: "Pilih jumlah sales Anda.",
    },
    sending: "Mengirim…",
    consent: "Dengan mengirim formulir ini, Anda setuju dihubungi Repskill tentang permintaan ini.",
    error: `Permintaan Anda belum terkirim. Coba lagi, atau kirim email ke ${contactEmail}.`,
    requested: {
      title: "Terima kasih. Permintaan Anda sudah kami terima.",
      body: "Tim kami akan segera menghubungi Anda untuk mengatur demo.",
    },
  },
  booking: {
    ...bookDemoPage.booking,
    skip: "Lewati dulu, hubungi saya lewat email",
    booked: {
      step: "Selesai",
      title: "Jadwal demo Anda sudah tercatat",
      text: "{time}. Undangannya sudah dikirim ke email Anda.",
    },
    intro: {
      text: "Demo 30 menit lewat Google Meet. Pilih tanggal, lalu jamnya. Semua jam dalam WIB.",
      timeZone: "Asia/Jakarta",
    },
  },
};
