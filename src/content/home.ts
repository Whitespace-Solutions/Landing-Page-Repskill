/** Konten halaman Home. Teks dipisah dari komponen agar mudah diganti tanpa menyentuh layout. */
import type { StaticImageData } from "next/image";
import captureShot from "@/assets/images/app/capture-approval.webp";
import learnShot from "@/assets/images/app/learn-chat.webp";
import practiceShot from "@/assets/images/app/practice-review.webp";
import teamShot from "@/assets/images/app/team-roleplays.webp";
import captureImage from "@/assets/images/hero/capture-woman.png";
import learnImage from "@/assets/images/hero/learn-man.png";
import practiceImage from "@/assets/images/hero/practice-woman.png";
import type { TourStep } from "@/components/mockups/product-tour";
import type { DuoIconName } from "@/components/ui/duo-icon";
import type { FeatureIconName } from "@/components/ui/feature-icon";
import type { CtaData, FaqData } from "./types";

export const heroHeadline = {
  /** Baris pertama, lalu kata yang selalu satu baris dengan kata bergantian (mulai layar xl) */
  lead: "Make Sales",
  lastWord: "Expertise",
  /** Kata oranye yang bergantian tanpa henti; kata pertama dibaca pembaca layar dan tampil saat "reduce motion". */
  rotatingWords: ["Scalable", "Accessible", "Actionable", "Measurable"],
};

/** Foto + kartu keterangan di ilustrasi hero Home (urutan baku Capture → Learn → Practice). */
export const heroPersonas: { icon: FeatureIconName; title: string; body: string; image: StaticImageData }[] =
  [
    { icon: "capture", title: "Capture", body: "Collect trusted sales knowledge", image: captureImage },
    { icon: "learn", title: "Learn", body: "Personalized AI coaching", image: learnImage },
    { icon: "practice", title: "Practice", body: "Real scenarios and feedback", image: practiceImage },
  ];

export const clientsSection = {
  eyebrow: "Our Clients",
  title: "Trusted by sales teams building capability",
};

/** Section masalah (sales deck, slide 2–4): tiga hal yang rusak + kenapa cara biasa tidak menempel. */
export const problemSection = {
  eyebrow: "The Problem",
  title: "The gap between top reps and the rest is costing you sales",
  highlight: "costing you sales",
  lead: "Top reps close deals, but winning skills are hard to share, so the rest of the team learns slowly on real customers.",
  pains: [
    {
      icon: "ramp",
      title: "Slow to learn",
      body: "New reps need months to get good, and every week costs deals.",
    },
    {
      icon: "pitch",
      title: "Mixed messages",
      body: "Same product, but customers hear a different story from each rep.",
    },
    {
      icon: "walkout",
      title: "Skills walk out",
      body: "When a top rep leaves, their know-how leaves too.",
    },
  ] satisfies { icon: DuoIconName; title: string; body: string }[],
  fixesLabel: "WHY THE USUAL FIXES FAIL",
  fixes: [
    { label: "Classroom training", verdict: "Easy to forget and hard to use." },
    { label: "Roleplay with coworkers", verdict: "Awkward, rare, and never scored." },
    { label: "Generic AI", verdict: "Sounds smart but doesn't know the business." },
  ],
  closing: {
    text: "Selling is a skill, and you get better by practice, not by reading more.",
    highlight: "practice",
  },
};

/** Tur produk di bawah hero. Layarnya diambil dari aplikasi yang sesungguhnya; nama orang dan perusahaan di dalamnya fiktif. */
export const solutionSection = {
  eyebrow: "How it works",
  title: "Meet Repskill: capture what works,\nlearn it, then practice it",
  highlight: "Repskill",
  lead: "A flight simulator for your sales team, built on your own playbook.",
  sampleNote: "Real screens from the app, with sample data.",
  tour: [
    {
      label: "Capture",
      body: "Interview your top performers by voice or upload what you already have. A content manager approves it before anyone uses it.",
      href: "/features/capture-knowledge/",
      linkLabel: "Explore Capture Knowledge",
      image: captureShot,
      alt: "Repskill Content Approval: sales articles submitted by contributors, each waiting for review.",
    },
    {
      label: "Learn",
      body: "Reps ask questions and get answers from your approved knowledge, with the source next to each answer.",
      href: "/features/learn-knowledge/",
      linkLabel: "Explore Learn Knowledge",
      image: learnShot,
      alt: "Repskill Chat: a step-by-step answer to how to handle a price objection, based on company knowledge.",
    },
    {
      label: "Practice",
      body: "Reps talk to an AI buyer out loud, then see what to fix first and the exact moment in the call where it happened.",
      href: "/features/practice/",
      linkLabel: "Explore Practice",
      image: practiceShot,
      alt: "Repskill practice review: 4 of 8 criteria passed, the call transcript, and what to fix first with timestamps.",
    },
    {
      label: "Coach",
      body: "Managers see who practiced, how each call was rated, and who improved since last time.",
      href: "/features/practice/#team-dashboard",
      linkLabel: "Explore Team Dashboard",
      image: teamShot,
      alt: "Repskill Team Dashboard: finished role plays across the company with ratings compared to the previous attempt.",
    },
  ] satisfies (TourStep & { body: string; href: string; linkLabel: string })[],
};

/** Pembeda (sales deck, slide 23 & 26): dibangun untuk Indonesia, tata kelola kelas enterprise. */
export const differentiators = {
  eyebrow: "Why Repskill",
  title: "Built for Indonesia and governed for enterprise",
  highlight: "Indonesia",
  lead: "Reps practice when it feels safe, and managers trust what the AI says. Both are designed in from the start.",
  columns: [
    {
      kicker: "NOT TRANSLATED. BUILT.",
      items: [
        {
          title: "Bahasa-native voices",
          body: "Buyers speak natural Indonesian and address your rep as Pak or Bu, just like a real customer would.",
        },
        {
          title: "Bilingual end to end",
          body: "English and Bahasa Indonesia across screens, buyer voices, and reports, so every rep feels at home.",
        },
        {
          title: "Voice-first practice",
          body: "A live spoken conversation with the buyer, not a text quiz, so reps build real confidence out loud.",
        },
        {
          title: "Your company's voice",
          body: "Every AI feature draws on your approved knowledge and follows the rules you set for it.",
        },
      ],
    },
    {
      kicker: "YOUR KNOWLEDGE STAYS YOURS.",
      items: [
        {
          title: "Separate company stores",
          body: "Each company's knowledge lives in its own isolated store, never mixed with anyone else's.",
        },
        {
          title: "Approval gates the AI",
          body: "Unapproved content never appears in any answer, roleplay, or score, so reps learn only what you trust.",
        },
        {
          title: "Roles and secure sign-in",
          body: "Set what the AI must never say, assign five roles, and sign in with Google or Microsoft plus two-factor.",
        },
        {
          title: "Practice is private by default",
          body: "By default, only the rep can play their practice recordings, unless they share a copy. If your company lets supervisors and admins listen, reps are told before the call starts.",
        },
      ],
    },
  ],
};

export const caseStudiesSection = {
  eyebrow: "Success Stories",
  title: "See Expertise Become Capability",
  lead: "See how organizations use Repskill to capture knowledge, build skills, and improve sales capability.",
  action: { label: "View Success Stories", href: "/success-stories/" },
};

export const homeFaq: FaqData = {
  eyebrow: "Questions",
  title: "What teams ask us first",
  items: [
    {
      question: "What is Repskill?",
      answer:
        "Repskill is an AI sales training platform. It collects what your best salespeople know, turns it into learning material, and lets every rep practice real sales conversations with an AI buyer that uses your own products and playbook.",
    },
    {
      question: "Can reps practice in Bahasa Indonesia?",
      answer:
        "Yes. The AI buyer speaks natural Indonesian or English, and the app is available in both languages.",
    },
    {
      question: "Do we need training material before we start?",
      answer:
        "No. The AI can interview your top performers by voice and draft articles from what they say. You can also upload documents, audio, and video you already have.",
    },
    {
      question: "Can managers listen to practice calls?",
      answer:
        "Not by default. Managers see ratings and transcripts, while the recording stays with the rep. If your company turns listening on, reps are told before the call starts.",
    },
    {
      question: "Can Repskill be customized for our company?",
      answer:
        "Yes. Larger organizations can ask for connections to their systems, their own workflows, and a rollout we run with them. See the Enterprise page.",
    },
  ],
};

export const homeCta: CtaData = {
  eyebrow: "Get Started",
  title: "Make Your Sales Expertise Scalable",
  highlight: "Scalable",
  body: "See how Repskill can help turn your organization's expertise into capability your whole sales team can build.",
  secondary: { label: "View Pricing", href: "/pricing/" },
};
