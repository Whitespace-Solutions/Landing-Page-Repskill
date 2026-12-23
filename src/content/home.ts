/** Konten halaman Home. Teks dipisah dari komponen agar mudah diganti tanpa menyentuh layout. */
import type { StaticImageData } from "next/image";
import captureImage from "@/assets/images/hero/capture-woman.png";
import learnImage from "@/assets/images/hero/learn-man.png";
import practiceImage from "@/assets/images/hero/practice-woman.png";
import type { DuoIconName } from "@/components/ui/duo-icon";
import type { ScreenCard } from "@/components/mockups/screen-pair";
import type { FeatureIconName } from "@/components/ui/feature-icon";
import { screens } from "./screens";
import type { CtaData, FaqData } from "./types";

export const heroHeadline = {
  /** Baris pertama, lalu kata yang selalu satu baris dengan kata bergantian (mulai layar xl) */
  lead: "Make Sales",
  lastWord: "Expertise",
  /** Kata oranye yang bergantian tanpa henti; kata pertama dibaca pembaca layar dan tampil saat "reduce motion". */
  rotatingWords: ["Scalable", "Accessible", "Actionable", "Measurable"],
};

/** Dua keterangan yang melayang di dekat layar panggilan live di hero Home. */
export const heroNotes = [
  { title: "Live voice call", body: "In Bahasa Indonesia or English" },
  { title: "After the call", body: "See what to fix first" },
];

/** Foto di CTA penutup Home (urutan baku Capture → Learn → Practice). */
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
    { label: "Role play with coworkers", verdict: "Awkward, rare, and never scored." },
    { label: "Generic AI", verdict: "Sounds smart but doesn't know the business." },
  ],
  closing: {
    text: "Selling is a skill, and you get better by practice, not by reading more.",
    highlight: "practice",
  },
};

/**
 * "How it works" di bawah hero: alur Capture → Learn → Practice → Reflect dengan satu cerita yang sama di semua layar
 * ("your price is too high"), supaya pengunjung paham bagaimana semua fiturnya tersambung.
 */
export const solutionSection = {
  eyebrow: "How it works",
  title: "Meet Repskill: capture what works,\nlearn it, then practice it",
  highlight: "Repskill",
  lead: "A flight simulator for your sales team. Follow one hard question, “your price is too high”, from your best rep to everyone else.",
  sampleNote: "Real screens from the app, with sample data.",
  steps: [
    {
      name: "Capture",
      body: "Your best reps explain how they sell. The AI turns it into articles the whole team can use.",
      href: "/features/capture-knowledge/",
      linkLabel: "Explore Capture Knowledge",
      screens: [
        {
          name: "Extraction Studio",
          title: "The AI interviews your best rep",
          body: "It asks by voice and writes the draft, so nobody has to write a document.",
          screen: screens.interview,
        },
        {
          name: "Content Approval",
          title: "Nothing goes live unchecked",
          body: "A content manager approves each article before your team or the AI can use it.",
          screen: screens.approval,
        },
      ],
    },
    {
      name: "Learn",
      body: "Every rep learns the same answer, taken from your own company knowledge.",
      href: "/features/learn-knowledge/",
      linkLabel: "Explore Learn Knowledge",
      screens: [
        {
          name: "AI Chat",
          title: "Reps ask, your knowledge answers",
          body: "They see which company article the answer came from.",
          screen: screens.chat,
        },
        {
          name: "Learning Path",
          title: "A short course that ends in practice",
          body: "Articles, videos, a test, and a graded role play in one path.",
          screen: screens.path,
        },
      ],
    },
    {
      name: "Practice",
      body: "Reps rehearse out loud in a live voice call, before a real customer is on the line.",
      href: "/features/practice/",
      linkLabel: "Explore Practice",
      featured: true,
      screens: [
        {
          name: "AI as customer",
          title: "The AI buys, your rep sells",
          body: "It pushes back like a real buyer. After the call, your rep gets a score and what to fix first.",
          screen: screens.aiCustomer,
        },
        {
          name: "AI as sales rep",
          title: "The AI sells, your rep is the customer",
          body: "Reps throw their hardest question at it and hear a good answer before they need one.",
          screen: screens.aiRep,
        },
      ],
    },
    {
      name: "Reflect",
      body: "See what to fix next, for one rep or the whole team.",
      href: "/features/practice/#reflection-studio",
      linkLabel: "Explore Reflection Studio",
      screens: [
        {
          name: "Reflection Studio",
          title: "Real meetings get feedback too",
          body: "Upload a recording and see what to fix first, with the exact moment it happened.",
          screen: screens.reflection,
        },
        {
          name: "Team Dashboard",
          title: "Managers see who is improving",
          body: "Who practiced, how each call was rated, and the change since last time.",
          screen: screens.teamRoleplays,
        },
      ],
    },
  ] as SolutionStep[],
};

type SolutionStep = {
  name: string;
  body: string;
  href: string;
  linkLabel: string;
  /** Panel gelap: hanya Practice, pembeda utama produk */
  featured?: boolean;
  screens: ScreenCard[];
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
