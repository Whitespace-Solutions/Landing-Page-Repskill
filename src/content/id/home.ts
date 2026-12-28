/**
 * Konten `/id/`: terjemahan `src/content/home.ts`, bentuknya sama. Section, urutan, ikon, dan gambarnya diambil dari Home
 * versi Inggris (`HomeSections`); di sini hanya teks dan tautan. Kalau teks Home berubah, ubah juga di sini.
 */
import { heroPersonas, problemSection, solutionSection, type HomeContent } from "../home";
import { idPrimaryCta } from "./navigation";
import { idHref } from "./routes";
import { idScreens } from "./screens";
import { whatIsRepskill } from "./site";

const [capture, learn, practice] = heroPersonas;
const [dimas, maya, yoga] = problemSection.reps;
const [captureStep, learnStep, practiceStep, coachStep] = solutionSection.tour;

export const idHomePage = {
  /** Tanpa judul: beranda memakai judul bawaan layout (`idSite.title`), seperti Home versi Inggris */
  metadata: {
    description:
      "Repskill membantu tim sales berlatih menjual dengan AI, belajar dari pengetahuan perusahaan sendiri, dan mendapat masukan dari percakapan nyata.",
  },
  content: {
    hero: {
      eyebrow: "Platform AI untuk kemampuan sales",
      headline: {
        lead: "Buat keahlian sales",
        lastWord: "mudah",
        rotatingWords: ["dibagikan", "diakses", "dipraktikkan", "diukur"],
      },
      lead: "Tim Anda berlatih percakapan sales dengan pembeli AI, dalam Bahasa Indonesia atau Inggris, lalu melihat apa yang perlu diperbaiki setelah setiap panggilan.",
      primary: idPrimaryCta,
      exploreLabel: "Kenali Repskill",
      personas: [
        { ...capture, title: "Kumpulkan", body: "Pengetahuan sales yang tepercaya" },
        { ...learn, title: "Pelajari", body: "Bimbingan AI yang personal" },
        { ...practice, title: "Latih", body: "Skenario nyata dan masukan" },
      ],
    },
    solution: {
      eyebrow: "Cara kerja",
      title: "Kenali Repskill: kumpulkan,\npelajari, lalu latih cara yang berhasil",
      highlight: "Repskill",
      lead: "Seperti simulator penerbangan untuk tim sales Anda, disusun dari panduan penjualan Anda sendiri.",
      sampleNote: "Tampilan asli dari aplikasi, dengan data contoh.",
      tour: [
        {
          label: "Kumpulkan",
          body: "Wawancarai sales terbaik Anda dengan suara atau unggah materi yang sudah ada. Manajer konten menyetujuinya sebelum dipakai siapa pun.",
          href: idHref(captureStep.href),
          linkLabel: "Lihat fitur Kumpulkan Pengetahuan",
          screens: [
            { label: "Wawancara AI", ...idScreens.interview },
            { label: "Persetujuan", ...idScreens.approval },
          ],
        },
        {
          label: "Pelajari",
          body: "Sales bertanya ke AI dan mendapat jawaban dari pengetahuan yang sudah Anda setujui, lengkap dengan sumbernya. Jalur Belajar menunjukkan apa yang harus dikuasai berikutnya.",
          href: idHref(learnStep.href),
          linkLabel: "Lihat fitur Pelajari Pengetahuan",
          screens: [
            { label: "Obrolan AI", ...idScreens.chat },
            { label: "Jalur Belajar", ...idScreens.path },
          ],
        },
        {
          label: "Latih",
          body: "Jelaskan pertemuannya dan AI menyusun skenarionya. Sales berbicara langsung dengan pembeli AI, lalu melihat apa yang perlu diperbaiki lebih dulu.",
          href: idHref(practiceStep.href),
          linkLabel: "Lihat Latihan",
          screens: [
            { label: "Scenario Studio", ...idScreens.scenarioCreate },
            { label: "AI Role Play", ...idScreens.aiCustomer },
          ],
        },
        {
          label: "Bimbing",
          body: "Unggah rekaman pertemuan nyata untuk melihat apa yang sudah bagus dan apa yang belum. Manajer melihat siapa yang sudah berlatih dan siapa yang makin berkembang.",
          href: idHref(coachStep.href),
          linkLabel: "Lihat Bimbingan",
          screens: [
            { label: "Studio Refleksi", ...idScreens.reflection },
            { label: "Dasbor Tim", ...idScreens.teamRoleplays },
          ],
        },
      ],
    },
    problem: {
      eyebrow: "Masalahnya",
      title: "Selisih kemampuan sales terbaik dan yang lain membuat Anda kehilangan penjualan",
      highlight: "kehilangan penjualan",
      lead: "Ajukan pertanyaan yang sama ke tiga sales Anda, dan jawabannya seperti dari tiga perusahaan berbeda.",
      customer: { label: "Pelanggan Anda", quote: "Harganya kemahalan." },
      reps: [
        {
          ...dimas,
          role: "Sales terbaik",
          answer: "Dibandingkan dengan penawaran yang mana, Pak?",
          title: "Keahlian ikut pergi",
          body: "Saat dia keluar, jawaban ini ikut hilang.",
        },
        {
          ...maya,
          role: "Bulan kedua",
          answer: "Hmm, saya tanya atasan saya dulu ya, Pak.",
          title: "Belajarnya lama",
          body: "Berbulan-bulan, di depan pelanggan sungguhan.",
        },
        {
          ...yoga,
          role: "Tahun ketiga",
          answer: "Oke, saya kasih diskon 20% deh, Pak.",
          title: "Pesannya berbeda-beda",
          body: "Produknya sama, ceritanya lain.",
        },
      ],
      closing: {
        text: "Menjual adalah keterampilan. Yang membuatnya makin baik adalah latihan, bukan lebih banyak membaca.",
        highlight: "latihan",
      },
    },
    differentiators: {
      eyebrow: "Mengapa Repskill",
      title: "Dibuat untuk Indonesia dengan tata kelola untuk perusahaan besar",
      highlight: "Indonesia",
      lead: "Sales mau berlatih ketika merasa aman, dan manajer percaya pada yang dikatakan AI. Keduanya dirancang sejak awal.",
      columns: [
        {
          kicker: "DIBUAT, BUKAN DITERJEMAHKAN.",
          items: [
            {
              title: "Suara berbahasa Indonesia",
              body: "Pembeli AI berbicara dalam Bahasa Indonesia yang wajar dan bisa menyapa sales Anda dengan Pak atau Bu.",
            },
            {
              title: "Dua bahasa di semua bagian",
              body: "Bahasa Indonesia dan Inggris di tampilan, suara pembeli, dan laporan.",
            },
            {
              title: "Suara perusahaan Anda",
              body: "AI memakai pengetahuan yang sudah Anda setujui dan mengikuti aturan Anda, termasuk apa yang tidak boleh dikatakannya.",
            },
          ],
        },
        {
          kicker: "PENGETAHUAN TETAP MILIK ANDA.",
          items: [
            {
              title: "Penyimpanan terpisah",
              body: "Pengetahuan setiap perusahaan disimpan di tempatnya sendiri dan tidak pernah bercampur dengan milik perusahaan lain.",
            },
            {
              title: "Peran dan akses yang aman",
              body: "Lima peran, masuk dengan Google, Microsoft, atau kata sandi, dan pilihan verifikasi dua langkah.",
            },
            {
              title: "Latihan bersifat pribadi",
              body: "Hanya sales itu sendiri yang bisa memutar rekaman latihannya, kecuali ia membagikan salinannya. Jika perusahaan Anda mengizinkan orang lain mendengarkan, sales diberi tahu sebelum panggilan dimulai.",
            },
          ],
        },
      ],
    },
    caseStudies: {
      eyebrow: "Kisah sukses",
      title: "Lihat keahlian menjadi kemampuan",
      lead: "Lihat bagaimana organisasi memakai Repskill untuk mengumpulkan pengetahuan, membangun keterampilan, dan meningkatkan kemampuan sales.",
      action: { label: "Lihat Kisah Sukses", href: "/success-stories/" },
    },
    clients: {
      eyebrow: "Klien kami",
      title: "Dipercaya tim sales yang sedang membangun kemampuan",
    },
    enterprise: {
      title: "Perlu Repskill yang disesuaikan dengan perusahaan Anda?",
      body: "Kami mengerjakan kebutuhan khusus organisasi sales besar: integrasi dengan sistem Anda, alur kerja Anda sendiri, dan penerapan yang kami jalankan bersama Anda.",
      cta: { label: "Lihat Enterprise", href: idHref("/enterprise/") },
    },
    faq: {
      eyebrow: "Tanya jawab",
      title: "Yang biasanya ditanyakan lebih dulu",
      items: [
        whatIsRepskill,
        {
          question: "Berapa harga Repskill?",
          answer:
            "Anda membayar satu harga untuk seluruh perusahaan, bukan per orang, dan setiap paket mencakup anggota tim tanpa batas. Harga terbarunya ada di halaman Harga.",
        },
        {
          question: "Apakah sales bisa berlatih dalam Bahasa Indonesia?",
          answer:
            "Bisa. Pembeli AI berbicara dalam Bahasa Indonesia yang wajar atau bahasa Inggris, dan aplikasinya tersedia dalam kedua bahasa.",
        },
        {
          question: "Apakah kami harus punya materi pelatihan dulu?",
          answer:
            "Tidak harus. AI dapat mewawancarai sales terbaik Anda dengan suara, lalu menyusun draf artikel dari jawaban mereka. Anda juga bisa mengunggah dokumen dan video yang sudah ada.",
        },
        {
          question: "Apakah sales perlu memasang aplikasi?",
          answer: "Tidak. Repskill berjalan di browser, di komputer maupun ponsel.",
        },
        {
          question: "Apakah manajer bisa mendengarkan panggilan latihan?",
          answer:
            "Tidak, kecuali perusahaan Anda mengizinkannya. Manajer melihat penilaian dan transkrip, sedangkan rekamannya tetap di tangan sales kecuali ia membagikannya. Kalau perusahaan mengizinkan, sales diberi tahu sebelum panggilan dimulai.",
        },
        {
          question: "Apakah Repskill bisa disesuaikan untuk perusahaan kami?",
          answer:
            "Bisa. Organisasi yang lebih besar dapat meminta integrasi dengan sistem mereka, alur kerja mereka sendiri, dan penerapan yang kami jalankan bersama. Lihat halaman Enterprise.",
        },
      ],
    },
    cta: {
      eyebrow: "Mulai",
      title: "Buat keahlian sales mudah dibagikan",
      highlight: "dibagikan",
      body: "Lihat bagaimana Repskill membantu mengubah keahlian organisasi Anda menjadi kemampuan yang dikuasai seluruh tim sales.",
      primary: idPrimaryCta,
      secondary: { label: "Lihat Harga", href: idHref("/pricing/") },
    },
  } satisfies HomeContent,
};
