/** Terjemahan `src/content/features.ts`: section, urutan, jangkar, foto, dan layarnya sama, hanya teksnya yang berbeda. */
import { capturePage, learnPage, practicePage, type FeaturePage } from "../features";
import type { FeatureBlockData, PageHeroData } from "../types";
import { idPrimaryCta } from "./navigation";
import { idHref } from "./routes";
import { idScreens } from "./screens";

type Scene = Extract<NonNullable<PageHeroData["visual"]>, { type: "persona-scene" }>;

/** Komposisi foto di hero: fotonya dari halaman Inggris, teks kartunya di sini */
const scene = (page: FeaturePage, text: Pick<Scene, "quote" | "popups">): Scene => ({
  ...(page.hero.visual as Scene),
  ...text,
});

const tour = (...steps: [string, keyof typeof idScreens][]): FeatureBlockData["visual"] => ({
  type: "tour",
  steps: steps.map(([label, screen]) => ({ label, ...idScreens[screen] })),
});

const pricingLink = { label: "Lihat Harga", href: idHref("/pricing/") };

export const idPracticePage: FeaturePage = {
  metadata: {
    title: "Latihan Role Play Sales dengan AI, Bahasa Indonesia dan Inggris",
    description:
      "Sales berbicara langsung dengan pembeli AI, dalam Bahasa Indonesia atau Inggris, lalu melihat nilai, yang perlu diperbaiki lebih dulu, dan di mana itu terjadi.",
  },
  hero: {
    eyebrow: "Fitur · Latihan & Refleksi",
    title: "Berlatih sebelum hari yang menentukan",
    highlight: "hari yang menentukan",
    lead: "Latih pertemuannya sebelum terjadi, dengan pembeli AI yang mengenal produk Anda. Tinjau pertemuan aslinya setelah selesai. Setiap panggilan yang dipimpin sales Anda dinilai dengan kriteria sales yang jelas, ditambah kriteria dari panduan Anda sendiri.",
    visual: scene(practicePage, {
      quote: {
        badge: "AI",
        kicker: "PEMBELI AI · VP TIDAK SABAR",
        role: "Perpanjangan · pernah kecewa",
        parts: [
          { text: "Waktu itu tim Anda terlambat. " },
          { text: "Apa bedanya kali ini?", highlight: true },
        ],
        quoted: true,
        footerLabel: "SARAN COACH",
        tags: ["Akui dulu, baru bertanya"],
      },
      popups: [
        { icon: "mic", label: "Role play langsung", text: "Suara · Bahasa Indonesia", live: true },
        { icon: "chart", label: "Penilaian siap", text: "Pembukaan · 3 dari 4" },
      ],
    }),
  },
  sections: [
    {
      id: "scenario-studio",
      eyebrow: "Scenario Studio",
      title: "Jadikan pertemuan sales apa pun bahan latihan",
      body: "Jelaskan pertemuannya dalam satu atau dua kalimat. AI melengkapi pembelinya, tujuannya, dan pengaturan lainnya.",
      points: [
        "Pilih karakter pembeli, suasana hatinya, dan tujuan panggilan",
        "Lihat apa saja yang dinilai sebelum mulai",
        "Atau mulai dari skenario yang sudah disetujui tim Anda",
      ],
      visual: tour(
        ["Mulai", "scenarioStart"],
        ["Jelaskan pertemuan", "scenarioCreate"],
        ["Siap dijalankan", "scenarioReady"],
      ),
    },
    {
      id: "ai-role-play",
      eyebrow: "AI Role Play",
      title: "Latih panggilannya dengan pembeli AI sebelum yang sungguhan",
      body: "Ini percakapan suara sungguhan. Anda menjual, AI berperan sebagai pembeli yang menyanggah, dan panggilan Anda diberi nilai.",
      points: [
        "Berbicara dalam Bahasa Indonesia atau Inggris",
        "Pembeli AI bicara berdasarkan artikel Anda sendiri, bukan naskah umum",
        "Bertukar peran: Anda menjadi pelanggan, AI menjadi sales",
        "Lihat yang perlu diperbaiki lebih dulu dan tepat di bagian mana itu terjadi",
      ],
      visual: tour(
        ["Panggilan langsung", "aiCustomer"],
        ["Hasil Anda", "practiceReview"],
        ["AI jadi sales", "aiRep"],
      ),
      continued: true,
    },
    {
      id: "reflection-studio",
      eyebrow: "Studio Refleksi",
      title: "Setiap pertemuan nyata menjadi bahan coaching",
      body: "Unggah rekaman pertemuan nyata. AI menguraikannya, dan bagian yang lemah menjadi skenario latihan berikutnya.",
      points: [
        "Presentasi sales: kekuatan, kekurangan, dan momen penting",
        "Coaching empat mata: masukan khusus untuk Anda, tidak terlihat oleh orang yang Anda bimbing",
        "Rapat tim: keputusan dan tindak lanjut, tanpa nilai",
        "Tanyakan apa saja tentang sesi itu kepada AI",
      ],
      visual: tour(["Hasil", "reflection"], ["Scorecard", "reflectionScorecard"]),
    },
    {
      id: "team-dashboard",
      eyebrow: "Dasbor Tim",
      title: "Ketahui posisi tim Anda yang sebenarnya",
      body: "Lihat siapa yang berlatih, bagaimana setiap panggilan dinilai, dan siapa yang perlu dibantu minggu ini.",
      points: [
        "Tugaskan jalur belajar dengan batas waktu dan pengingat",
        "Bandingkan setiap panggilan dengan percobaan sebelumnya",
        "Unduh laporan bulanan dalam bentuk PDF",
        "Supervisor melihat penilaian, transkrip, dan rekaman yang diunggah; rekaman latihan tetap pribadi kecuali perusahaan Anda mengizinkannya didengarkan",
      ],
      visual: tour(["Tim", "team"], ["Role play", "teamRoleplays"]),
    },
  ],
  ctaVisual: practicePage.ctaVisual,
  cta: {
    eyebrow: "Mulai",
    title: "Beri tim Anda tempat yang aman untuk berlatih",
    highlight: "berlatih",
    body: "Lihat bagaimana Repskill membantu tim sales Anda berlatih, meninjau, dan memperbaiki diri sebelum percakapan yang penting.",
    primary: idPrimaryCta,
    secondary: pricingLink,
  },
};

export const idCapturePage: FeaturePage = {
  metadata: {
    title: "Kumpulkan Pengetahuan Sales Terbaik Anda dengan AI",
    description:
      "AI mewawancarai sales terbaik Anda dengan suara dan menyusun draf artikel dari jawabannya. Manajer konten menyetujui setiap artikel sebelum dipakai.",
  },
  hero: {
    eyebrow: "Fitur · Kumpulkan Pengetahuan",
    title: "Kumpulkan keahlian di balik penjualan terbaik Anda",
    highlight: "penjualan terbaik Anda",
    lead: "Wawancarai sales terbaik Anda, ubah berkas apa pun menjadi konten yang siap ditinjau, dan setujui semuanya sebelum dipakai tim atau AI.",
    visual: scene(capturePage, {
      quote: {
        badge: "TP",
        kicker: "SALES TERBAIK",
        quoted: true,
        footerLabel: "TERCATAT",
        role: "Account Executive · Enterprise",
        parts: [
          { text: "Kalau harga dibahas terlalu cepat, " },
          { text: "saya kembali ke masalah yang sudah kami sepakati.", highlight: true },
        ],
        tags: ["Menjawab keberatan"],
      },
      popups: [
        { icon: "mic", label: "Studio Ekstraksi", text: "Wawancara suara berjalan", live: true },
        { icon: "document", label: "Draf artikel siap", text: "Dikirim ke manajer konten untuk ditinjau" },
      ],
    }),
  },
  sections: [
    {
      id: "extraction-studio",
      eyebrow: "Studio Ekstraksi",
      title: "Para ahli cukup bercerita, tidak perlu menulis",
      body: "Wawancara suara dengan AI selama 15 sampai 25 menit mengubah pengetahuan sales terbaik Anda menjadi konten yang tersusun.",
      points: [
        "Wawancara bebas atau terfokus pada satu topik",
        "Pertanyaan lanjutan dari AI menangkap kalimat yang terbukti berhasil",
        "Supervisor bisa menugaskan topik, misalnya “kemahalan”",
        "Setiap wawasan menjadi draf artikel untuk ditinjau",
      ],
      visual: tour(["Wawancara langsung", "interview"], ["Cara memulai", "interviewTypes"]),
    },
    {
      id: "add-content",
      eyebrow: "Tambah Konten",
      title: "Unggah berkasnya, AI menyusun drafnya, Anda yang memeriksa",
      body: "Unggah materi yang sudah Anda punya. AI mengubahnya menjadi artikel yang siap ditinjau dan mengusulkan rinciannya.",
      points: [
        "Dokumen dan video, satu per satu atau sekaligus",
        "Video mendapat transkrip dan ringkasan dari AI",
        "Periksa setiap usulan AI sebelum mengirimnya",
      ],
      visual: tour(["Unggah", "upload"]),
    },
    {
      id: "content-approval",
      eyebrow: "Persetujuan Konten",
      title: "Manajer konten menentukan apa yang tayang",
      body: "Kiriman tidak terlihat oleh tim dan AI sampai disetujui.",
      points: [
        "Setujui, atau kembalikan dengan alasan tertulis",
        "Pertanyaan obrolan yang belum terjawab menjadi permintaan konten",
        "AI menandai konten yang bertentangan dan yang sudah usang",
        "Gabungkan konten ganda tanpa kehilangan aslinya",
      ],
      visual: tour(["Persetujuan", "approval"], ["Pertanyaan belum terjawab", "unanswered"]),
    },
  ],
  ctaVisual: capturePage.ctaVisual,
  cta: {
    eyebrow: "Mulai",
    title: "Buat keahlian orang terbaik Anda mudah dibagikan",
    highlight: "mudah dibagikan",
    body: "Lihat bagaimana Repskill mengumpulkan pengetahuan sales terbaik Anda dan menjadikannya bekal bagi seluruh tim.",
    primary: idPrimaryCta,
    secondary: { label: "Lanjut: Pelajari Pengetahuan", href: idHref("/features/learn-knowledge/") },
  },
};

export const idLearnPage: FeaturePage = {
  metadata: {
    title: "Jalur Belajar Sales dan Obrolan AI dari Panduan Anda Sendiri",
    description:
      "Sales mendapat jawaban dari pengetahuan yang sudah Anda setujui, lengkap dengan sumbernya, dan mengikuti jalur belajar dengan tes dan role play yang dinilai.",
  },
  hero: {
    eyebrow: "Fitur · Pelajari Pengetahuan",
    title: "Ubah pengetahuan jadi bahan belajar seluruh tim",
    highlight: "bahan belajar",
    lead: "Pustaka pengetahuan dan e-learning di satu tempat: panduan penjualan Anda, obrolan AI yang menjawab dari pengetahuan perusahaan, dan jalur belajar dengan tes serta latihan nyata.",
    visual: scene(learnPage, {
      quote: {
        badge: "AI",
        kicker: "OBROLAN AI",
        role: "Dari panduan penjualan Anda",
        parts: [
          { text: "Buka dengan kendala operasional mereka, lalu " },
          { text: "tutup dengan langkah berikutnya yang jelas tanggalnya.", highlight: true },
        ],
        footerLabel: "SUMBER",
        tags: ["Panduan penjualan · 94%"],
      },
      popups: [
        { icon: "path", label: "Jalur Belajar", text: "Orientasi Sales · 2 dari 12" },
        { icon: "check", label: "Tes lulus", text: "Dasar produk · 9/10" },
      ],
    }),
  },
  sections: [
    {
      id: "knowledge-universe",
      eyebrow: "Pustaka Pengetahuan",
      title: "Panduan penjualan Anda di satu tempat",
      body: "SOP, panduan, dan demo di satu tempat, sehingga pengetahuannya tetap di perusahaan.",
      points: [
        "Cari dengan bahasa sehari-hari",
        "Artikel, dokumen, dan video dalam folder yang Anda atur",
        "Menjadi dasar jalur belajar, role play, dan penilaian",
        "Tim Anda hanya melihat konten yang sudah disetujui",
      ],
      visual: tour(["Folder", "knowledge"]),
    },
    {
      id: "chat",
      eyebrow: "Obrolan AI",
      title: "Obrolan AI yang mengenal perusahaan Anda",
      body: "Sales bertanya dengan bahasa sehari-hari. Jawabannya diambil dari pengetahuan yang sudah Anda setujui, kecuali pengaturannya diubah.",
      points: [
        "Jawaban dari pengetahuan Anda menampilkan sumber dan tingkat kecocokannya",
        "Pengetahuan umum diberi tanda yang jelas",
        "Ada AI khusus, seperti pelatih negosiasi dan penasihat ROI",
        "Bicara atau ketik dalam Bahasa Indonesia atau Inggris",
      ],
      visual: tour(["Jawaban", "chat"]),
    },
    {
      id: "learning-path",
      eyebrow: "Jalur Belajar",
      title: "Yang harus dikuasai setiap karyawan baru",
      body: "Tugaskan jalur belajar yang disusun dari pengetahuan Anda. Tambahkan tes atau role play yang dinilai di modul mana pun.",
      points: [
        "Konten, tes, dan role play yang dinilai dalam satu jalur",
        "Batas waktu dengan pengingat otomatis",
        "Halaman kemajuan menunjukkan apa yang perlu dikerjakan berikutnya",
      ],
      visual: tour(["Jalur", "path"]),
    },
  ],
  ctaVisual: learnPage.ctaVisual,
  cta: {
    eyebrow: "Mulai",
    title: "Bangun pembelajaran dari keahlian Anda sendiri",
    highlight: "keahlian Anda sendiri",
    body: "Lihat bagaimana Repskill mengubah pengetahuan perusahaan Anda menjadi bahan belajar yang bisa dikembangkan tim sales Anda.",
    primary: idPrimaryCta,
    secondary: { label: "Lanjut: Latihan", href: idHref("/features/practice/") },
  },
};
