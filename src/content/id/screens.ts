/** Layar aplikasi untuk halaman `/id`: daftar yang sama dengan `src/content/screens.ts`, dengan gambar dan keterangan Indonesia. */
import captureApproval from "@/assets/images/app/id/capture-approval.webp";
import captureApprovalPhone from "@/assets/images/app/id/capture-approval-phone.webp";
import captureExtraction from "@/assets/images/app/id/capture-extraction.webp";
import captureGaps from "@/assets/images/app/id/capture-gaps.webp";
import captureInterview from "@/assets/images/app/id/capture-interview.webp";
import captureInterviewPhone from "@/assets/images/app/id/capture-interview-phone.webp";
import captureUpload from "@/assets/images/app/id/capture-upload.webp";
import captureUploadPhone from "@/assets/images/app/id/capture-upload-phone.webp";
import learnChat from "@/assets/images/app/id/learn-chat.webp";
import learnChatPhone from "@/assets/images/app/id/learn-chat-phone.webp";
import learnKnowledge from "@/assets/images/app/id/learn-knowledge.webp";
import learnKnowledgePhone from "@/assets/images/app/id/learn-knowledge-phone.webp";
import learnPath from "@/assets/images/app/id/learn-path.webp";
import learnPathPhone from "@/assets/images/app/id/learn-path-phone.webp";
import practiceAiCustomer from "@/assets/images/app/id/practice-ai-customer.webp";
import practiceAiCustomerPhone from "@/assets/images/app/id/practice-ai-customer-phone.webp";
import practiceAiRep from "@/assets/images/app/id/practice-ai-rep.webp";
import practiceAiRepPhone from "@/assets/images/app/id/practice-ai-rep-phone.webp";
import practiceCreate from "@/assets/images/app/id/practice-create.webp";
import practiceCreatePhone from "@/assets/images/app/id/practice-create-phone.webp";
import practiceReady from "@/assets/images/app/id/practice-ready.webp";
import practiceReview from "@/assets/images/app/id/practice-review.webp";
import practiceReviewPhone from "@/assets/images/app/id/practice-review-phone.webp";
import practiceScenario from "@/assets/images/app/id/practice-scenario.webp";
import practiceScenarioPhone from "@/assets/images/app/id/practice-scenario-phone.webp";
import reflectionResult from "@/assets/images/app/id/reflection-result.webp";
import reflectionResultPhone from "@/assets/images/app/id/reflection-result-phone.webp";
import reflectionScorecard from "@/assets/images/app/id/reflection-scorecard.webp";
import reflectionScorecardPhone from "@/assets/images/app/id/reflection-scorecard-phone.webp";
import teamDashboard from "@/assets/images/app/id/team-dashboard.webp";
import teamDashboardPhone from "@/assets/images/app/id/team-dashboard-phone.webp";
import teamRoleplays from "@/assets/images/app/id/team-roleplays.webp";
import teamRoleplaysPhone from "@/assets/images/app/id/team-roleplays-phone.webp";
import { screens } from "../screens";
import type { AppScreenData } from "../types";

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
    "Scenario Studio di Repskill: berperan sebagai penjual menghadapi pembeli AI, atau sebagai pelanggan yang menantang AI.",
  scenarioCreate:
    "Membuat skenario di Repskill: pertemuannya dijelaskan dalam beberapa kalimat singkat, dan AI siap mengisi langkah-langkahnya.",
  scenarioReady:
    "Skenario yang siap dipakai di Repskill: kriteria penilaian panggilan dan cara menjalankannya, yaitu latihan, menantang AI, menonton contoh panggilan, atau mendengarkan podcast.",
  practiceReview:
    "Hasil latihan di Repskill: 4 dari 8 kriteria terpenuhi, apa yang perlu diperbaiki lebih dulu, dan di menit mana dalam panggilan hal itu terjadi.",
  reflection:
    "Hasil Studio Refleksi di Repskill untuk panggilan sales yang nyata tentang harga: 11 dari 15 kriteria terpenuhi, ringkasan, dan yang perlu diperbaiki lebih dulu.",
  reflectionScorecard:
    "Scorecard Studio Refleksi di Repskill: 11 dari 15 kriteria sales terpenuhi, dikelompokkan dari pembukaan sampai penutupan, masing-masing ditandai lulus atau tidak lulus.",
  team: "Dasbor Tim di Repskill: siapa yang aktif hari ini, jalur belajar yang lewat batas waktu, dan siapa yang perlu dibantu.",
  teamRoleplays:
    "Role play di Dasbor Tim Repskill: setiap panggilan yang selesai dengan penilaiannya dan perubahannya sejak percobaan sebelumnya.",
};

/** Gambar yang sama dengan versi Inggris, diambil saat aplikasi berbahasa Indonesia. */
const images: Record<keyof typeof screens, Pick<AppScreenData, "image" | "phone">> = {
  interview: { image: captureInterview, phone: captureInterviewPhone },
  interviewTypes: { image: captureExtraction },
  upload: { image: captureUpload, phone: captureUploadPhone },
  approval: { image: captureApproval, phone: captureApprovalPhone },
  unanswered: { image: captureGaps },
  knowledge: { image: learnKnowledge, phone: learnKnowledgePhone },
  chat: { image: learnChat, phone: learnChatPhone },
  path: { image: learnPath, phone: learnPathPhone },
  aiCustomer: { image: practiceAiCustomer, phone: practiceAiCustomerPhone },
  aiRep: { image: practiceAiRep, phone: practiceAiRepPhone },
  scenarioStart: { image: practiceScenario, phone: practiceScenarioPhone },
  scenarioCreate: { image: practiceCreate, phone: practiceCreatePhone },
  scenarioReady: { image: practiceReady },
  practiceReview: { image: practiceReview, phone: practiceReviewPhone },
  reflection: { image: reflectionResult, phone: reflectionResultPhone },
  reflectionScorecard: { image: reflectionScorecard, phone: reflectionScorecardPhone },
  team: { image: teamDashboard, phone: teamDashboardPhone },
  teamRoleplays: { image: teamRoleplays, phone: teamRoleplaysPhone },
};

export const idScreens = Object.fromEntries(
  Object.entries(screens).map(([key, screen]) => [
    key,
    { ...screen, ...images[key as keyof typeof screens], alt: alts[key as keyof typeof screens] },
  ]),
) as typeof screens;
