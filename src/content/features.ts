/** Konten halaman fitur, urut alur produk: Capture Knowledge → Learn Knowledge → Practice. */
import type { StaticImageData } from "next/image";
import captureExtraction from "@/assets/images/app/capture-extraction.webp";
import captureUpload from "@/assets/images/app/capture-upload.webp";
import captureApproval from "@/assets/images/app/capture-approval.webp";
import captureGaps from "@/assets/images/app/capture-gaps.webp";
import learnChat from "@/assets/images/app/learn-chat.webp";
import learnChatSources from "@/assets/images/app/learn-chat-sources.webp";
import learnKnowledge from "@/assets/images/app/learn-knowledge.webp";
import learnPath from "@/assets/images/app/learn-path.webp";
import practiceCreate from "@/assets/images/app/practice-create.webp";
import practiceReady from "@/assets/images/app/practice-ready.webp";
import practiceReview from "@/assets/images/app/practice-review.webp";
import practiceScenario from "@/assets/images/app/practice-scenario.webp";
import reflectionResult from "@/assets/images/app/reflection-result.webp";
import reflectionScorecard from "@/assets/images/app/reflection-scorecard.webp";
import teamDashboard from "@/assets/images/app/team-dashboard.webp";
import teamRoleplays from "@/assets/images/app/team-roleplays.webp";
import capturePortrait from "@/assets/images/cta/capture-portrait.webp";
import learnPortrait from "@/assets/images/cta/learn-portrait.webp";
import practicePortrait from "@/assets/images/cta/practice-portrait.webp";
import type { VisualCtaLayout } from "@/components/sections/shared/visual-cta";
import type { FeatureKey } from "./success-stories";
import type { CtaData, FeatureBlockData, PageHeroData } from "./types";

export const featureInfo: Record<
  FeatureKey,
  { label: string; href: string; tools: string; description: string }
> = {
  capture: {
    label: "Capture Knowledge",
    href: "/features/capture-knowledge/",
    tools: "Extraction Studio · Add Content · Content Manager",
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
    description: "Roleplay real sales situations with AI, then reflect and improve.",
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
    title: "AI Sales Role Play in Bahasa Indonesia and English",
    description:
      "Reps sell to an AI buyer out loud, in Bahasa Indonesia or English, then see a score, what to fix first, and the moment in the call where it happened.",
  },
  hero: {
    eyebrow: "Features · Practice & Reflect",
    title: "Practice Before It Matters",
    highlight: "Before It Matters",
    lead: "Rehearse the meeting before it happens, with an AI buyer that knows your products. Review the real one after it happens. Every call your reps lead is scored on clear sales criteria, plus the ones you add from your playbook.",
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
        { icon: "mic", label: "Live roleplay", text: "Voice · Bahasa Indonesia", live: true },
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
      visual: {
        type: "tour",
        steps: [
          {
            label: "Start",
            image: practiceScenario,
            alt: "Repskill Scenario Studio: play the seller against an AI customer, or play the customer and challenge the AI.",
          },
          {
            label: "Describe the meeting",
            image: practiceCreate,
            alt: "Repskill Create a scenario: the meeting described in two sentences, ready for the AI to fill in the steps.",
          },
          {
            label: "Ready to run",
            image: practiceReady,
            alt: "Repskill A ready scenario: the criteria the call will be scored on, and the ways to run it: practice, challenge the AI, watch a demo call, or listen to a podcast.",
          },
        ],
      },
    },
    {
      id: "you-vs-ai",
      eyebrow: "You vs AI",
      title: "Practice the call live with an AI buyer before it counts",
      body: "You play the rep. The AI plays a believable buyer who pushes back, then scores the call on your criteria.",
      points: [
        "Practice out loud in Bahasa Indonesia or English",
        "Buyers know your playbooks, not the grading rules",
        "Flip roles or hear an AI top rep run the call",
        "Get scored on your rubric and see what to say next",
      ],
      visual: {
        type: "tour",
        steps: [
          {
            label: "Review",
            image: practiceReview,
            alt: "Repskill Practice review: 4 of 8 criteria passed, the transcript, what to fix first, and what to keep doing.",
          },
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
          {
            label: "Result",
            image: reflectionResult,
            alt: "Repskill Reflection Studio result for a sales call: 11 of 15 criteria passed, a summary, and what to fix first.",
          },
          {
            label: "Scorecard",
            image: reflectionScorecard,
            alt: "Repskill Reflection Studio scorecard: each criterion marked pass or fail next to the transcript of the call.",
          },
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
          {
            label: "Team",
            image: teamDashboard,
            alt: "Repskill Team Dashboard: people active today, overdue learning paths, and who needs attention.",
          },
          {
            label: "Role plays",
            image: teamRoleplays,
            alt: "Repskill Team Dashboard role plays: each finished call with its rating and the change since the previous attempt.",
          },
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
    title: "Capture Your Top Sales Reps' Knowledge With AI",
    description:
      "An AI interviews your best salespeople by voice and drafts articles from what they say. A content manager approves each one before anyone uses it.",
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
        { icon: "document", label: "Draft article ready", text: "Sent to Content Manager for review" },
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
          {
            label: "Interview",
            image: captureExtraction,
            alt: "Repskill Extraction Studio: choose a free-form or a context-driven AI interview.",
          },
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
        steps: [
          {
            label: "Upload",
            image: captureUpload,
            alt: "Repskill Add Content: drop files, let the AI prepare drafts, then review and send them.",
          },
        ],
      },
    },
    {
      id: "content-manager",
      eyebrow: "Content Manager",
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
          {
            label: "Approval",
            image: captureApproval,
            alt: "Repskill Content Approval: sales articles submitted by contributors, each waiting for review.",
          },
          {
            label: "Unanswered questions",
            image: captureGaps,
            alt: "Repskill Unanswered Questions: what reps asked in Chat that the content could not answer, with how often it was asked.",
          },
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
    title: "Sales Learning Paths and AI Chat on Your Own Playbook",
    description:
      "Reps get answers from your approved knowledge with the source shown, and follow learning paths with tests and graded role plays.",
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
        "Articles, videos, and audio in folders you control",
        "Powers learning paths, roleplays, and scorecards",
        "Your team sees only approved content",
      ],
      visual: {
        type: "tour",
        steps: [
          {
            label: "Folders",
            image: learnKnowledge,
            alt: "Repskill Knowledge Universe: search, and company folders with who can see each one.",
          },
        ],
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
        steps: [
          {
            label: "Answer",
            image: learnChat,
            alt: "Repskill Chat: a step-by-step answer to how to handle a price objection.",
          },
          {
            label: "Sources",
            image: learnChatSources,
            alt: "Repskill Chat: the sources behind the answer, each with a match level.",
          },
        ],
      },
    },
    {
      id: "learning-path",
      eyebrow: "Learning Path",
      title: "What every new hire must master",
      body: "Assign a path built from your knowledge. Add a test or a graded roleplay to any module.",
      points: [
        "Content, tests, and graded roleplays in one path",
        "Due dates with automatic reminders",
        "Progress shows what to do next",
      ],
      visual: {
        type: "tour",
        steps: [
          {
            label: "Path",
            image: learnPath,
            alt: "Repskill Learning Path: an objection handling path with its modules and progress.",
          },
        ],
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
