/** Terjemahan `src/content/about.ts` */
import { aboutPage, type AboutPage } from "../about";
import { idPrimaryCta } from "./navigation";
import { idHref } from "./routes";

const [mentor, builder] = aboutPage.philosophy.archetypes;
const [captureStep, learnStep, practiceStep, reflectStep] = aboutPage.approach.steps;
const href = (step: { href?: string }) => step.href && idHref(step.href);

export const idAboutPage: AboutPage = {
  metadata: {
    title: "Tentang Kami",
    description:
      "Repskill ada supaya keahlian sales terbaik mudah dibagikan ke seluruh tim. Kenali visi, misi, filosofi, dan pendekatan kami.",
  },
  hero: {
    eyebrow: "Tentang Repskill",
    title: "Kami membantu tim sales belajar dari yang\u00a0terbaik",
    highlight: "yang\u00a0terbaik",
    lead: "Repskill adalah platform AI untuk kemampuan sales. Kami mengumpulkan pengetahuan sales terbaik Anda dan menjadikannya bahan belajar, latihan, dan coaching untuk seluruh tim.",
  },
  why: {
    eyebrow: "Mengapa Repskill ada",
    title: "Keahlian sales yang hebat tidak seharusnya hanya dimiliki segelintir orang",
    body: "Repskill membantu organisasi mengumpulkan, menyusun, melatih, dan menyebarkan keahlian itu ke seluruh tim.",
    statements: [
      {
        id: "vision",
        key: "Visi kami",
        text: "Dunia tempat keahlian sales yang hebat bisa dipelajari, dilatih, dan disebarkan.",
      },
      {
        id: "mission",
        key: "Misi kami",
        text: "Membantu organisasi mengumpulkan pengetahuan sales terbaiknya dan menjadikannya pembelajaran, latihan, dan coaching yang terus berjalan.",
      },
    ],
  },
  philosophy: {
    eyebrow: "Filosofi kami",
    title: "Separuh mentor, separuh pembangun",
    body: "Kami membimbing orang seperti pelatih yang dipercaya, dan membangun kemampuan seperti sistem yang baik: tersusun, bisa diulang, dan siap diperluas.",
    archetypes: [
      {
        ...mentor,
        name: "Sang mentor",
        line: "Membantu setiap sales makin baik dalam percakapan yang penting.",
        traits: ["Berpengetahuan", "Mendukung", "Membimbing"],
      },
      {
        ...builder,
        name: "Sang pembangun",
        line: "Menjadikan bimbingan itu sistem yang bisa dipakai seluruh tim.",
        traits: ["Tersusun", "Mudah diperluas", "Mengejar hasil"],
      },
    ],
    principles: [
      {
        name: "Berdasarkan pengetahuan Anda",
        desc: "Coaching memakai pengetahuan perusahaan yang sudah ditinjau dan disetujui, bukan saran umum.",
      },
      {
        name: "Dibuat untuk situasi sales nyata",
        desc: "Latihannya seputar situasi yang benar-benar dihadapi sales, dari pertemuan pertama sampai keberatan harga.",
      },
      {
        name: "Mendukung, bukan menghakimi",
        desc: "Masukan menunjukkan kekurangan dan cara menutupnya, sehingga sales terus berkembang dengan percaya diri.",
      },
      {
        name: "Selalu ada langkah berikutnya",
        desc: "Setiap sesi menunjukkan apa yang perlu dipelajari atau dilatih berikutnya.",
      },
    ],
  },
  approach: {
    id: "approach",
    eyebrow: "Pendekatan kami",
    title: "Kumpulkan keahlian. Bangun keterampilan. Perluas kemampuan",
    body: "Kemampuan sales tumbuh lewat siklus yang bisa diulang, di atas Pustaka Pengetahuan yang sudah ditinjau dan disetujui tim Anda.",
    steps: [
      {
        name: "Kumpulkan",
        message: "Kumpulkan pengetahuan perusahaan dan sales terbaik ke satu sumber yang tepercaya.",
        tag: "Studio Ekstraksi",
        href: href(captureStep),
      },
      {
        name: "Pelajari",
        message: "Ubah pengetahuan itu menjadi pembelajaran terarah yang bisa diikuti setiap sales.",
        tag: "Jalur Belajar",
        href: href(learnStep),
      },
      {
        name: "Latih",
        message: "Simulasikan situasi sales yang realistis dengan pembeli AI sebelum panggilan nyata.",
        tag: "Scenario Studio",
        href: href(practiceStep),
      },
      {
        name: "Tinjau",
        message: "Pahami apa yang terjadi, mengapa terjadi, dan apa yang perlu dicoba berikutnya.",
        tag: "Studio Refleksi",
        href: href(reflectStep),
      },
    ],
  },
  cta: {
    eyebrow: "Mulai",
    title: "Manfaatkan pengetahuan sales terbaik Anda",
    highlight: "terbaik Anda",
    body: "Jadwalkan demo untuk melihat bagaimana Repskill mengubah pengetahuan sales terbaik Anda menjadi keterampilan yang bisa dilatih seluruh tim.",
    primary: idPrimaryCta,
    secondary: { label: "Lihat Harga", href: idHref("/pricing/") },
  },
};
