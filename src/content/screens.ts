/**
 * Layar aplikasi yang dipakai di Home dan halaman fitur: satu sumber untuk gambar dan keterangannya.
 * `phone` = potongan persegi dari aplikasi di ponsel, supaya teksnya terbaca di layar kecil.
 * Semua nama orang, perusahaan, dan isi di dalamnya fiktif. Cara mengambil: docs/design-system/08-imagery.md.
 */
import captureApproval from "@/assets/images/app/capture-approval.webp";
import captureApprovalPhone from "@/assets/images/app/capture-approval-phone.webp";
import captureExtraction from "@/assets/images/app/capture-extraction.webp";
import captureGaps from "@/assets/images/app/capture-gaps.webp";
import captureInterview from "@/assets/images/app/capture-interview.webp";
import captureInterviewPhone from "@/assets/images/app/capture-interview-phone.webp";
import captureUpload from "@/assets/images/app/capture-upload.webp";
import captureUploadPhone from "@/assets/images/app/capture-upload-phone.webp";
import learnChat from "@/assets/images/app/learn-chat.webp";
import learnChatPhone from "@/assets/images/app/learn-chat-phone.webp";
import learnKnowledge from "@/assets/images/app/learn-knowledge.webp";
import learnKnowledgePhone from "@/assets/images/app/learn-knowledge-phone.webp";
import learnPath from "@/assets/images/app/learn-path.webp";
import learnPathPhone from "@/assets/images/app/learn-path-phone.webp";
import practiceAiCustomer from "@/assets/images/app/practice-ai-customer.webp";
import practiceAiCustomerPhone from "@/assets/images/app/practice-ai-customer-phone.webp";
import practiceAiRep from "@/assets/images/app/practice-ai-rep.webp";
import practiceAiRepPhone from "@/assets/images/app/practice-ai-rep-phone.webp";
import practiceCreate from "@/assets/images/app/practice-create.webp";
import practiceCreatePhone from "@/assets/images/app/practice-create-phone.webp";
import practiceReady from "@/assets/images/app/practice-ready.webp";
import practiceReview from "@/assets/images/app/practice-review.webp";
import practiceReviewPhone from "@/assets/images/app/practice-review-phone.webp";
import practiceScenario from "@/assets/images/app/practice-scenario.webp";
import practiceScenarioPhone from "@/assets/images/app/practice-scenario-phone.webp";
import reflectionResult from "@/assets/images/app/reflection-result.webp";
import reflectionResultPhone from "@/assets/images/app/reflection-result-phone.webp";
import reflectionScorecard from "@/assets/images/app/reflection-scorecard.webp";
import reflectionScorecardPhone from "@/assets/images/app/reflection-scorecard-phone.webp";
import teamDashboard from "@/assets/images/app/team-dashboard.webp";
import teamDashboardPhone from "@/assets/images/app/team-dashboard-phone.webp";
import teamRoleplays from "@/assets/images/app/team-roleplays.webp";
import teamRoleplaysPhone from "@/assets/images/app/team-roleplays-phone.webp";
import type { AppScreenData } from "./types";

export const screens = {
  interview: {
    image: captureInterview,
    phone: captureInterviewPhone,
    alt: "Repskill Extraction Studio: the AI interviews a top rep about “your price is too high” and lists the insights it captured.",
  },
  interviewTypes: {
    image: captureExtraction,
    alt: "Repskill Extraction Studio: choose a free-form or a context-driven AI interview.",
  },
  upload: {
    image: captureUpload,
    phone: captureUploadPhone,
    alt: "Repskill Add Content: drop files, let the AI prepare drafts, then review and send them.",
  },
  approval: {
    image: captureApproval,
    phone: captureApprovalPhone,
    alt: "Repskill Content Approval: sales articles submitted by contributors, each waiting for review.",
  },
  unanswered: {
    image: captureGaps,
    alt: "Repskill Unanswered Questions: what reps asked in Chat that the content could not answer, with how often it was asked.",
  },
  knowledge: {
    image: learnKnowledge,
    phone: learnKnowledgePhone,
    alt: "Repskill Knowledge Universe: search, and company folders with who can see each one.",
  },
  chat: {
    image: learnChat,
    phone: learnChatPhone,
    alt: "Repskill AI Chat: four steps for a customer who says the price is too high, with the company articles the answer came from.",
  },
  path: {
    image: learnPath,
    phone: learnPathPhone,
    alt: "Repskill Learning Path: a reading and a video finished, then a test and a graded role play still to do, with a due date.",
  },
  aiCustomer: {
    image: practiceAiCustomer,
    phone: practiceAiCustomerPhone,
    alt: "Repskill live voice call in Bahasa Indonesia: the AI plays a skeptical operations director who says another vendor is 20% cheaper.",
  },
  aiRep: {
    image: practiceAiRep,
    phone: practiceAiRepPhone,
    alt: "Repskill live voice call: the rep plays the customer and the AI plays a top sales rep who answers a price objection.",
  },
  scenarioStart: {
    image: practiceScenario,
    phone: practiceScenarioPhone,
    alt: "Repskill Scenario Studio: play the seller against an AI customer, or play the customer and challenge the AI.",
  },
  scenarioCreate: {
    image: practiceCreate,
    phone: practiceCreatePhone,
    alt: "Repskill Create a scenario: the meeting described in two sentences, ready for the AI to fill in the steps.",
  },
  scenarioReady: {
    image: practiceReady,
    alt: "Repskill A ready scenario: the criteria the call will be scored on, and the ways to run it: practice, challenge the AI, watch a demo call, or listen to a podcast.",
  },
  practiceReview: {
    image: practiceReview,
    phone: practiceReviewPhone,
    alt: "Repskill practice review: 4 of 8 criteria passed, what to fix first, and the moment in the call where each one happened.",
  },
  reflection: {
    image: reflectionResult,
    phone: reflectionResultPhone,
    alt: "Repskill Reflection Studio result for a real renewal meeting: 11 of 15 criteria passed, a summary, and what to fix first.",
  },
  reflectionScorecard: {
    image: reflectionScorecard,
    phone: reflectionScorecardPhone,
    alt: "Repskill Reflection Studio scorecard: 11 of 15 sales criteria passed, grouped from opening to closing, each marked pass or fail.",
  },
  team: {
    image: teamDashboard,
    phone: teamDashboardPhone,
    alt: "Repskill Team Dashboard: people active today, overdue learning paths, and who needs attention.",
  },
  teamRoleplays: {
    image: teamRoleplays,
    phone: teamRoleplaysPhone,
    alt: "Repskill Team Dashboard role plays: each finished call with its rating and the change since the previous attempt.",
  },
} satisfies Record<string, AppScreenData>;
