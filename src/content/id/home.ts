/**
 * Konten `/id/`: terjemahan `src/content/home.ts`, bentuknya sama. Section, urutan, ikon, dan gambarnya diambil dari Home
 * versi Inggris (`HomeSections`); di sini hanya teks dan tautan. Kalau teks Home berubah, ubah juga di sini.
 */
import { heroPersonas, problemSection, solutionSection, type HomeContent } from "../home";
import { idPrimaryCta } from "./navigation";
import { idPages } from "./routes";
import { whatIsRepskill } from "./site";

const [capture, learn, practice] = heroPersonas;
const [slow, mixed, leaving] = problemSection.pains;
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
      lead: "Tim Anda menjalani latihan percakapan sales nyata dengan pembeli AI, dalam Bahasa Indonesia atau Inggris, dan melihat yang perlu diperbaiki setelah setiap panggilan.",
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
          ...captureStep,
          label: "Kumpulkan",
          body: "Wawancarai sales terbaik Anda dengan suara atau unggah materi yang sudah ada. Pengelola konten menyetujuinya sebelum dipakai siapa pun.",
          linkLabel: "Lihat Capture Knowledge",
          alt: "Persetujuan konten di Repskill: artikel sales yang dikirim para kontributor, masing-masing menunggu ditinjau.",
        },
        {
          ...learnStep,
          label: "Pelajari",
          body: "Sales bertanya dan mendapat jawaban dari pengetahuan yang sudah Anda setujui, dengan sumber di samping setiap jawaban.",
          linkLabel: "Lihat Learn Knowledge",
          alt: "Obrolan di Repskill: jawaban langkah demi langkah tentang cara menghadapi keberatan harga, berdasarkan pengetahuan perusahaan.",
        },
        {
          ...practiceStep,
          label: "Latih",
          body: "Sales berbicara langsung dengan pembeli AI, lalu melihat apa yang perlu diperbaiki lebih dulu dan tepat di bagian mana dalam panggilan hal itu terjadi.",
          href: idPages.rolePlay.href,
          linkLabel: "Lihat AI Role Play",
          alt: "Hasil latihan di Repskill: 4 dari 8 kriteria terpenuhi, transkrip panggilan, dan yang perlu diperbaiki lebih dulu beserta waktu kejadiannya.",
        },
        {
          ...coachStep,
          label: "Bimbing",
          body: "Manajer melihat siapa yang sudah berlatih, bagaimana penilaian setiap panggilan, dan siapa yang membaik sejak latihan sebelumnya.",
          linkLabel: "Lihat Dasbor Tim",
          alt: "Dasbor Tim di Repskill: role play yang sudah selesai di seluruh perusahaan, dengan penilaian yang dibandingkan dengan percobaan sebelumnya.",
        },
      ],
    },
    problem: {
      eyebrow: "Masalahnya",
      title: "Jarak antara sales terbaik dan yang lain membuat Anda kehilangan penjualan",
      highlight: "kehilangan penjualan",
      lead: "Sales terbaik berhasil menutup penjualan, tetapi keahliannya sulit dibagikan. Anggota tim lain belajar pelan-pelan di depan pelanggan sungguhan.",
      pains: [
        {
          ...slow,
          title: "Belajarnya lama",
          body: "Sales baru perlu berbulan-bulan untuk mahir, dan setiap minggu ada penjualan yang lepas.",
        },
        {
          ...mixed,
          title: "Pesannya berbeda-beda",
          body: "Produknya sama, tetapi pelanggan mendengar cerita yang berbeda dari setiap sales.",
        },
        {
          ...leaving,
          title: "Keahlian ikut pergi",
          body: "Saat sales terbaik keluar, ilmunya ikut terbawa.",
        },
      ],
      fixesLabel: "MENGAPA CARA BIASA GAGAL",
      fixes: [
        { label: "Pelatihan di kelas", verdict: "Mudah dilupakan dan sulit dipakai." },
        { label: "Role play dengan rekan kerja", verdict: "Canggung, jarang, dan tidak pernah dinilai." },
        { label: "AI umum", verdict: "Terdengar pintar, tetapi tidak mengenal bisnis Anda." },
      ],
      closing: {
        text: "Menjual adalah keterampilan, dan Anda menjadi lebih baik dengan latihan, bukan dengan lebih banyak membaca.",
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
              body: "Bahasa Indonesia dan Inggris di tampilan, suara pembeli, dan laporan, sehingga setiap sales merasa nyaman.",
            },
            {
              title: "Latihan dengan suara",
              body: "Percakapan lisan langsung dengan pembeli, bukan kuis tertulis, sehingga sales benar-benar percaya diri saat berbicara.",
            },
            {
              title: "Suara perusahaan Anda",
              body: "Fitur AI memakai pengetahuan yang sudah Anda setujui dan mengikuti aturan yang Anda tetapkan.",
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
              title: "AI menunggu persetujuan",
              body: "Artikel dan berkas tidak dipakai dalam jawaban, role play, dan penilaian sampai disetujui.",
            },
            {
              title: "Peran dan akses yang aman",
              body: "Tentukan apa yang tidak boleh dikatakan AI, atur lima peran, dan masuk dengan Google, Microsoft, atau kata sandi dengan pilihan verifikasi dua langkah.",
            },
            {
              title: "Latihan bersifat pribadi",
              body: "Secara bawaan, hanya sales itu sendiri yang bisa memutar rekaman latihannya, kecuali ia membagikan salinannya. Jika perusahaan Anda mengizinkan supervisor dan admin mendengarkan, sales diberi tahu sebelum panggilan dimulai.",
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
      body: "Kami mengerjakan kebutuhan khusus organisasi sales besar: sambungan ke sistem Anda, alur kerja Anda sendiri, dan penerapan yang kami jalankan bersama Anda.",
      cta: { label: "Lihat Enterprise", href: "/enterprise/" },
    },
    faq: {
      eyebrow: "Tanya jawab",
      title: "Yang biasanya ditanyakan lebih dulu",
      items: [
        whatIsRepskill,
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
          question: "Apakah manajer bisa mendengarkan panggilan latihan?",
          answer:
            "Secara bawaan tidak. Manajer melihat penilaian dan transkrip, sedangkan rekamannya tetap di tangan sales. Jika perusahaan Anda mengizinkannya, sales diberi tahu sebelum panggilan dimulai.",
        },
        {
          question: "Apakah Repskill bisa disesuaikan untuk perusahaan kami?",
          answer:
            "Bisa. Organisasi yang lebih besar dapat meminta sambungan ke sistem mereka, alur kerja mereka sendiri, dan penerapan yang kami jalankan bersama. Lihat halaman Enterprise.",
        },
      ],
    },
    cta: {
      eyebrow: "Mulai",
      title: "Buat keahlian sales mudah dibagikan",
      highlight: "dibagikan",
      body: "Lihat bagaimana Repskill membantu mengubah keahlian organisasi Anda menjadi kemampuan yang bisa dibangun seluruh tim sales.",
      primary: idPrimaryCta,
      secondary: { label: "Lihat Harga", href: idPages.pricing.href },
    },
  } satisfies HomeContent,
};
