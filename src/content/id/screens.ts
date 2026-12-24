/** Layar aplikasi untuk halaman `/id`: daftar yang sama dengan `src/content/screens.ts`, dengan keterangan Indonesia. */
import { screens } from "../screens";

const alts: Record<keyof typeof screens, string> = {
  interview:
    "Studio Ekstraksi di Repskill: AI mewawancarai sales terbaik tentang “harganya kemahalan” dan mencatat wawasan yang didapat.",
  interviewTypes: "Studio Ekstraksi di Repskill: pilih wawancara AI bebas atau wawancara dengan konteks.",
  upload: "Tambah Konten di Repskill: letakkan berkas, biarkan AI menyiapkan draf, lalu tinjau dan kirim.",
  approval:
    "Persetujuan Konten di Repskill: artikel sales kiriman para kontributor, masing-masing menunggu ditinjau.",
  unanswered:
    "Pertanyaan Belum Terjawab di Repskill: pertanyaan sales di Obrolan yang belum bisa dijawab dari konten, beserta seberapa sering ditanyakan.",
  knowledge:
    "Pustaka Pengetahuan di Repskill: pencarian dan folder perusahaan, dengan siapa yang bisa melihatnya.",
  chat: "Obrolan AI di Repskill: empat langkah saat pelanggan bilang harganya terlalu mahal, dengan artikel perusahaan yang menjadi sumbernya.",
  path: "Jalur Belajar di Repskill: satu bacaan dan satu video selesai, lalu satu tes dan satu role play bernilai yang masih harus dikerjakan, dengan batas waktu.",
  aiCustomer:
    "Panggilan suara langsung di Repskill dalam Bahasa Indonesia: AI berperan sebagai direktur operasional yang ragu dan bilang vendor lain 20% lebih murah.",
  aiRep:
    "Panggilan suara langsung di Repskill: Anda berperan sebagai pelanggan, dan AI berperan sebagai sales andal yang menjawab keberatan harga.",
  scenarioStart:
    "Scenario Studio di Repskill: berperan sebagai penjual menghadapi pelanggan AI, atau sebagai pelanggan yang menantang AI.",
  scenarioCreate:
    "Membuat skenario di Repskill: pertemuannya dijelaskan dalam dua kalimat, dan AI siap mengisi langkah-langkahnya.",
  scenarioReady:
    "Skenario yang siap dipakai di Repskill: kriteria penilaian panggilan dan cara menjalankannya, yaitu latihan, menantang AI, menonton contoh panggilan, atau mendengarkan podcast.",
  practiceReview:
    "Hasil latihan di Repskill: 4 dari 8 kriteria terpenuhi, apa yang perlu diperbaiki lebih dulu, dan di menit mana dalam panggilan hal itu terjadi.",
  reflection:
    "Hasil Studio Refleksi di Repskill untuk rapat perpanjangan kontrak yang nyata: 11 dari 15 kriteria terpenuhi, ringkasan, dan yang perlu diperbaiki lebih dulu.",
  reflectionScorecard:
    "Lembar penilaian Studio Refleksi di Repskill: 11 dari 15 kriteria sales terpenuhi, dikelompokkan dari pembukaan sampai penutupan, masing-masing ditandai lulus atau belum.",
  team: "Dasbor Tim di Repskill: siapa yang aktif hari ini, jalur belajar yang lewat batas waktu, dan siapa yang perlu dibantu.",
  teamRoleplays:
    "Role play di Dasbor Tim Repskill: setiap panggilan yang selesai dengan penilaiannya dan perubahannya sejak percobaan sebelumnya.",
};

export const idScreens = Object.fromEntries(
  Object.entries(screens).map(([key, screen]) => [
    key,
    { ...screen, alt: alts[key as keyof typeof screens] },
  ]),
) as typeof screens;
