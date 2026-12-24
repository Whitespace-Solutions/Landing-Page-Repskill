/** Konten halaman Home. Teks dipisah dari komponen agar mudah diganti tanpa menyentuh layout. */
import type { StaticImageData } from "next/image";
import captureImage from "@/assets/images/hero/capture-woman.webp";
import learnImage from "@/assets/images/hero/learn-man.webp";
import practiceImage from "@/assets/images/hero/practice-woman.webp";
import type { DuoIconName } from "@/components/ui/duo-icon";
import type { FeatureIconName } from "@/components/ui/feature-icon";
import type { enterpriseBand } from "./enterprise";
import { primaryCta } from "./navigation";
import { screens } from "./screens";
import type { AppScreenData, CtaData, FaqData } from "./types";

export const heroHeadline = {
  /** Baris pertama, lalu kata yang selalu satu baris dengan kata bergantian (mulai layar xl) */
  lead: "Make Sales",
  lastWord: "Expertise",
  /** Kata oranye yang bergantian tanpa henti; kata pertama dibaca pembaca layar dan tampil saat "reduce motion". */
  rotatingWords: ["Scalable", "Accessible", "Actionable", "Measurable"],
};

/** Foto + kartu keterangan di hero dan CTA penutup Home (urutan baku Capture → Learn → Practice). */
export const heroPersonas: { icon: FeatureIconName; title: string; body: string; image: StaticImageData }[] =
  [
    { icon: "capture", title: "Capture", body: "Collect trusted sales knowledge", image: captureImage },
    { icon: "learn", title: "Learn", body: "Personalized AI coaching", image: learnImage },
    { icon: "practice", title: "Practice", body: "Real scenarios and feedback", image: practiceImage },
  ];

export const heroSection = {
  eyebrow: "AI-Powered Sales Capability Platform",
  headline: heroHeadline,
  lead: "Your reps practice real sales calls with an AI buyer, in Bahasa Indonesia or English, and see what to fix after every call.",
  primary: primaryCta,
  /** Tombol kedua: turun ke tur produk di halaman yang sama */
  exploreLabel: "Explore Repskill",
  personas: heroPersonas,
};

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
    { label: "Role play with coworkers", verdict: "Awkward, rare, and never scored." },
    { label: "Generic AI", verdict: "Sounds smart but doesn't know the business." },
  ],
  closing: {
    text: "Selling is a skill, and you get better by practice, not by reading more.",
    highlight: "practice",
  },
};

/** Tur produk di bawah hero: satu layar aplikasi per langkah (`screens.ts`), maju sendiri tanpa perlu diklik. */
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
      screen: screens.approval,
    },
    {
      label: "Learn",
      body: "Reps ask questions and get answers from your approved knowledge, with the source next to each answer.",
      href: "/features/learn-knowledge/",
      linkLabel: "Explore Learn Knowledge",
      screen: screens.chat,
    },
    {
      label: "Practice",
      body: "Reps talk to an AI buyer out loud, then see what to fix first and the exact moment in the call where it happened.",
      href: "/features/practice/",
      linkLabel: "Explore Practice",
      screen: screens.aiCustomer,
    },
    {
      label: "Coach",
      body: "Managers see who practiced, how each call was rated, and who improved since last time.",
      href: "/features/practice/#team-dashboard",
      linkLabel: "Explore Team Dashboard",
      screen: screens.teamRoleplays,
    },
  ] satisfies { label: string; body: string; href: string; linkLabel: string; screen: AppScreenData }[],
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
          body: "Buyers speak natural Indonesian and can address your rep as Pak or Bu.",
        },
        {
          title: "Bilingual end to end",
          body: "English and Bahasa Indonesia across screens, buyer voices, and reports.",
        },
        {
          title: "Your company's voice",
          body: "The AI uses the knowledge you approved and follows your rules, including what it must not say.",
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
          title: "Roles and secure sign-in",
          body: "Five roles, sign-in with Google, Microsoft, or a password, and optional two-factor.",
        },
        {
          title: "Practice is private by default",
          body: "By default, only the rep can play their practice recordings, unless they share a copy. If your company turns listening on, reps are told before the call starts.",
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
      question: "How much does Repskill cost?",
      answer:
        "You pay one price for the whole company, not per person, and every plan includes unlimited members. The current prices are on the Pricing page.",
    },
    {
      question: "Can reps practice in Bahasa Indonesia?",
      answer:
        "Yes. The AI buyer speaks natural Indonesian or English, and the app is available in both languages.",
    },
    {
      question: "Do we need training material before we start?",
      answer:
        "No. The AI can interview your top performers by voice and draft articles from what they say. You can also upload documents and videos you already have.",
    },
    {
      question: "Do reps need to install anything?",
      answer: "No. Repskill runs in the browser, on a computer or a phone.",
    },
    {
      question: "Can managers listen to practice calls?",
      answer:
        "Not by default. Managers see ratings and transcripts, while the recording stays with the rep unless they share it. If your company turns listening on, reps are told before the call starts.",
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

/** Isi Home dalam satu bahasa, dirender oleh `HomeSections`. Versi Bahasa Indonesia: `src/content/id/home.ts`. */
export type HomeContent = {
  hero: typeof heroSection;
  solution: typeof solutionSection;
  problem: typeof problemSection;
  differentiators: typeof differentiators;
  caseStudies: typeof caseStudiesSection;
  clients: typeof clientsSection;
  enterprise: typeof enterpriseBand;
  faq: FaqData;
  cta: CtaData;
};
