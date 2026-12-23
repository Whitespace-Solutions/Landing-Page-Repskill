/** Konten halaman fitur, urut alur produk: Capture Knowledge → Learn Knowledge → Practice. */
import type { StaticImageData } from "next/image";
import capturePortrait from "@/assets/images/cta/capture-portrait.webp";
import learnPortrait from "@/assets/images/cta/learn-portrait.webp";
import practicePortrait from "@/assets/images/cta/practice-portrait.webp";
import type { VisualCtaLayout } from "@/components/sections/shared/visual-cta";
import { screens } from "./screens";
import type { FeatureKey } from "./success-stories";
import type { CtaData, FeatureBlockData, PageHeroData } from "./types";

export const featureInfo: Record<
  FeatureKey,
  { label: string; href: string; tools: string; description: string }
> = {
  capture: {
    label: "Capture Knowledge",
    href: "/features/capture-knowledge/",
    tools: "Extraction Studio · Add Content · Content Approval",
    description: "Capture and structure the expertise of your best people.",
  },
  learn: {
    label: "Learn Knowledge",
    href: "/features/learn-knowledge/",
    tools: "Knowledge Universe · Chat · Learning Path",
    description: "Turn approved company knowledge into structured learning.",
  },
  practice: {
    label: "Practice",
    href: "/features/practice/",
    tools: "Scenario Studio · Reflection Studio · Team Dashboard",
    description: "Role play real sales calls with AI, then reflect and improve.",
  },
};

export type FeaturePage = {
  metadata: { title: string; description: string };
  hero: PageHeroData;
  sections: FeatureBlockData[];
  cta: CtaData;
  /** Foto heksagon + komposisi untuk CTA terang (`VisualCta`). Tanpa ini halaman memakai `FinalCta` gelap. */
  ctaVisual?: { image: StaticImageData; layout: VisualCtaLayout };
};

export const practicePage: FeaturePage = {
  metadata: {
    title: "Practice — AI Sales Role Play & Reflection",
    description:
      "Rehearse the meeting before it happens with an AI buyer that knows your products, review the real one after it happens, and score every call on clear criteria, including your own.",
  },
  hero: {
    eyebrow: "Features · Practice & Reflect",
    title: "Practice Before It Matters",
    highlight: "Before It Matters",
    lead: "Rehearse the meeting before it happens, with an AI buyer that knows your products. Review the real one after it happens. Every call is scored on clear sales criteria, plus the ones you add from your playbook.",
    visual: {
      type: "persona-scene",
      image: practicePortrait,
      quote: {
        badge: "AI",
        kicker: "AI BUYER · IMPATIENT VP",
        role: "Renewal call · burned by us before",
        parts: [
          { text: "Last time your team delivered late. " },
          { text: "Why would this be different?", highlight: true },
        ],
        quoted: true,
        footerLabel: "COACH TIP",
        tags: ["Acknowledge first, then ask"],
      },
      popups: [
        { icon: "mic", label: "Live role play", text: "Voice · Bahasa Indonesia", live: true },
        { icon: "chart", label: "Scorecard ready", text: "Opening · 3 of 4 met" },
      ],
    },
  },
  sections: [
    {
      id: "scenario-studio",
      eyebrow: "Scenario Studio",
      title: "Turn any sales meeting into a practice scenario",
      body: "Describe the meeting in a sentence or two. The AI fills in the buyer, the goal, and the rest of the setup.",
      points: [
        "Pick the buyer's persona, mood, and the goal of the call",
        "See what the call will be scored on before you start",
        "Or start from a scenario your team already approved",
      ],
      callSample: true,
      visual: {
        type: "tour",
        steps: [
          { label: "Start", ...screens.scenarioStart },
          { label: "Describe the meeting", ...screens.scenarioCreate },
          { label: "Ready to run", ...screens.scenarioReady },
          { label: "Live call", ...screens.aiCustomer },
        ],
      },
    },
    {
      id: "ai-role-play",
      eyebrow: "AI Role Play",
      title: "Practice the call live with an AI buyer before it counts",
      body: "It is a real voice conversation. You sell, the AI plays a buyer who pushes back, and your call gets a score.",
      points: [
        "Speak out loud in Bahasa Indonesia or English",
        "Buyers draw on your own articles, not a generic script",
        "Switch seats: you play the customer, the AI plays the sales rep",
        "See what to fix first and the exact moment it happened",
      ],
      visual: {
        type: "tour",
        steps: [
          { label: "Your review", ...screens.practiceReview },
          { label: "AI as sales rep", ...screens.aiRep },
        ],
      },
      continued: true,
    },
    {
      id: "reflection-studio",
      eyebrow: "Reflection Studio",
      title: "Every real meeting becomes coaching",
      body: "Upload a real meeting. AI breaks it down, and weak spots become your next practice scenario.",
      points: [
        "Sales presentations: strengths, gaps, and key moments",
        "Coaching 1-on-1s: feedback the person you coached never sees",
        "Team meetings: decisions and action items, no scores",
        "Ask the AI anything about the session",
      ],
      visual: {
        type: "tour",
        steps: [
          { label: "Result", ...screens.reflection },
          { label: "Scorecard", ...screens.reflectionScorecard },
        ],
      },
    },
    {
      id: "team-dashboard",
      eyebrow: "Team Dashboard",
      title: "Know where your team really stands",
      body: "See who practiced, how each call was rated, and who needs attention this week.",
      points: [
        "Assign learning paths with due dates and reminders",
        "Compare each call with the previous attempt",
        "Export a monthly report as PDF",
        "Supervisors see ratings, transcripts, and uploaded calls; practice recordings stay private unless your company allows listening",
      ],
      visual: {
        type: "tour",
        steps: [
          { label: "Team", ...screens.team },
          { label: "Role plays", ...screens.teamRoleplays },
        ],
      },
    },
  ],
  ctaVisual: { image: practicePortrait, layout: "practice" },
  cta: {
    eyebrow: "Get Started",
    title: "Give Your Team a Safe Place to Practice",
    highlight: "Practice",
    body: "See how Repskill helps your sales team rehearse, reflect, and improve before the conversations that matter.",
    secondary: { label: "View Pricing", href: "/pricing/" },
  },
};

export const capturePage: FeaturePage = {
  metadata: {
    title: "Capture Knowledge — Extraction Studio",
    description:
      "Interview your top performers, turn any file into review-ready content, and approve everything before your team or the AI uses it.",
  },
  hero: {
    eyebrow: "Features · Capture Knowledge",
    title: "Capture the Expertise Behind Your Best Sales Performance",
    highlight: "Best Sales Performance",
    lead: "Interview your top performers, turn any file into review-ready content, and approve everything before your team or the AI uses it.",
    visual: {
      type: "persona-scene",
      image: learnPortrait,
      quote: {
        badge: "TP",
        kicker: "TOP PERFORMER",
        quoted: true,
        footerLabel: "EXTRACTED",
        role: "Account Executive · Enterprise",
        parts: [
          { text: "When pricing comes up early, " },
          { text: "I go back to the problem we agreed on.", highlight: true },
        ],
        tags: ["Objection handling"],
      },
      popups: [
        { icon: "mic", label: "Extraction Studio", text: "Voice interview in progress", live: true },
        { icon: "document", label: "Draft article ready", text: "Sent to a content manager for review" },
      ],
    },
  },
  sections: [
    {
      id: "extraction-studio",
      eyebrow: "Extraction Studio",
      title: "Experts talk instead of writing",
      body: "A 15 to 25 minute AI voice interview turns what your top performers know into structured content.",
      points: [
        "Free-form or topic-focused interviews",
        "AI follow-ups capture the exact words that work",
        "Supervisors can assign topics, like “too expensive”",
        "Every insight becomes a draft article for review",
      ],
      visual: {
        type: "tour",
        steps: [
          { label: "Live interview", ...screens.interview },
          { label: "Ways to start", ...screens.interviewTypes },
        ],
      },
    },
    {
      id: "add-content",
      eyebrow: "Add Content",
      title: "Drop it in and let AI draft it for you to check",
      body: "Upload what you already have. AI turns it into review-ready articles and suggests the details.",
      points: [
        "Documents and videos, one by one or in bulk",
        "Videos get a transcript and an AI summary",
        "Review every AI suggestion before you submit",
      ],
      visual: {
        type: "tour",
        steps: [{ label: "Upload", ...screens.upload }],
      },
    },
    {
      id: "content-approval",
      eyebrow: "Content Approval",
      title: "A content manager approves what goes live",
      body: "Submissions stay hidden from your team and the AI until they are approved.",
      points: [
        "Approve, or send back with a written reason",
        "Unanswered chat questions become content requests",
        "AI flags conflicting and outdated content",
        "Merge duplicates and keep the originals",
      ],
      visual: {
        type: "tour",
        steps: [
          { label: "Approval", ...screens.approval },
          { label: "Unanswered questions", ...screens.unanswered },
        ],
      },
    },
  ],
  ctaVisual: { image: learnPortrait, layout: "capture" },
  cta: {
    eyebrow: "Get Started",
    title: "Make Your Best People's Expertise Scalable",
    highlight: "Scalable",
    body: "See how Repskill captures what your top performers know and turns it into knowledge your whole team can use.",
    secondary: { label: "Next: Learn Knowledge", href: "/features/learn-knowledge/" },
  },
};

export const learnPage: FeaturePage = {
  metadata: {
    title: "Learn Knowledge — Knowledge Universe & Learning Path",
    description:
      "Your playbook in one place, an AI chat grounded in your company's knowledge, and learning paths with tests and graded role plays.",
  },
  hero: {
    eyebrow: "Features · Learn Knowledge",
    title: "Turn Knowledge Into Learning People Can Build On",
    highlight: "Learning",
    lead: "A knowledge base and an e-learning platform in one place: your playbook, an AI chat grounded in your company's knowledge, and learning paths with tests and real practice.",
    visual: {
      type: "persona-scene",
      image: capturePortrait,
      quote: {
        badge: "AI",
        kicker: "AI CHAT",
        role: "Grounded in your playbook",
        parts: [
          { text: "Open with their operational pain, then " },
          { text: "close with a dated next step.", highlight: true },
        ],
        footerLabel: "SOURCE",
        tags: ["Sales playbook · 94%"],
      },
      popups: [
        { icon: "path", label: "Learning Path", text: "Onboarding Sales · 2 of 12 done" },
        { icon: "check", label: "Test passed", text: "Product basics · 9/10" },
      ],
    },
  },
  sections: [
    {
      id: "knowledge-universe",
      eyebrow: "Knowledge Universe",
      title: "Your playbook in one place",
      body: "SOPs, playbooks, and demos in one place, so knowledge stays with the company.",
      points: [
        "Search in plain language",
        "Articles, documents, and videos in folders you control",
        "Powers learning paths, role plays, and scorecards",
        "Your team sees only approved content",
      ],
      visual: {
        type: "tour",
        steps: [{ label: "Folders", ...screens.knowledge }],
      },
    },
    {
      id: "chat",
      eyebrow: "AI Chat",
      title: "An AI chat that knows your company",
      body: "Reps ask in plain language and get answers from your approved knowledge by default.",
      points: [
        "Answers from your knowledge show their sources and how well they match",
        "General knowledge is clearly labeled",
        "Specialists like Negotiation Coach and ROI Advisor",
        "Speak or type in Bahasa Indonesia or English",
      ],
      visual: {
        type: "tour",
        steps: [{ label: "Answer", ...screens.chat }],
      },
    },
    {
      id: "learning-path",
      eyebrow: "Learning Path",
      title: "What every new hire must master",
      body: "Assign a path built from your knowledge. Add a test or a graded role play to any module.",
      points: [
        "Content, tests, and graded role plays in one path",
        "Due dates with automatic reminders",
        "Progress shows what to do next",
      ],
      visual: {
        type: "tour",
        steps: [{ label: "Path", ...screens.path }],
      },
    },
  ],
  ctaVisual: { image: capturePortrait, layout: "learn" },
  cta: {
    eyebrow: "Get Started",
    title: "Build Learning Around Your Own Expertise",
    highlight: "Your Own Expertise",
    body: "See how Repskill turns your company knowledge into learning your sales team can build on.",
    secondary: { label: "Next: Practice", href: "/features/practice/" },
  },
};
