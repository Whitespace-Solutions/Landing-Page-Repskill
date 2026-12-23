/**
 * Konten halaman Enterprise: langganan biasa vs solusi khusus (biaya implementasi + maintenance).
 * Klaim keamanan di sini harus benar di aplikasi yang sudah rilis. Jangan menulis sertifikasi, SAML, atau hosting khusus
 * sebelum benar-benar ada.
 */
import dashboardShot from "@/assets/images/app/team-roleplays.webp";
import { contactEmail } from "@/config/site";
import type { FaqData, Link, MessageFormData, PageHeroData } from "./types";

/** Pesan lewat email, sengaja terpisah dari Book Demo (pilih jadwal di kalender). */
const talk: Link = { label: "Talk to Us", href: "/enterprise/#talk" };

export const enterpriseBand = {
  title: "Need Repskill built around your company?",
  body: "We take on custom work for larger sales organizations: connections to your systems, your own workflows, and a rollout we run with you.",
  cta: { label: "See Enterprise", href: "/enterprise/" },
};

export const enterprisePage: {
  metadata: { title: string; description: string };
  hero: PageHeroData;
  options: {
    eyebrow: string;
    title: string;
    lead: string;
    columns: [string, string];
    rows: { label: string; values: [string, string] }[];
  };
  build: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  process: { eyebrow: string; title: string; lead: string; steps: { title: string; body: string }[] };
  security: { eyebrow: string; title: string; lead: string; items: { title: string; body: string }[] };
  faq: FaqData;
  talk: {
    eyebrow: string;
    title: string;
    highlight: string;
    lead: string;
    demo: { text: string; link: Link };
    form: MessageFormData;
  };
} = {
  metadata: {
    title: "Enterprise: Custom AI Sales Training Solutions",
    description:
      "Repskill for large sales organizations: custom development, a guided rollout, and a maintenance agreement, on a platform with approval, roles, and separate company data.",
  },
  hero: {
    eyebrow: "Enterprise",
    title: "Repskill, Built Around Your Company",
    highlight: "Your Company",
    lead: "For sales organizations that need more than a standard subscription. The team that builds Repskill adapts it to your process, rolls it out with you, and maintains it.",
    primary: talk,
    secondary: { label: "View Pricing", href: "/pricing/" },
    visual: {
      type: "screenshot",
      image: dashboardShot,
      alt: "Repskill Team Dashboard: finished role plays across the company, each with a rating and the change since the previous attempt.",
    },
  },
  options: {
    eyebrow: "Two ways to work with us",
    title: "Start standard or go custom",
    lead: "Many companies need only the subscription. We will tell you if that is you.",
    columns: ["Subscription", "Custom solution"],
    rows: [
      {
        label: "Fits",
        values: [
          "Teams ready to start with the platform as it is",
          "Companies with their own process, systems, or rules",
        ],
      },
      { label: "You get", values: ["The Repskill platform", "The platform, plus what we build for you"] },
      {
        label: "Setup",
        values: [
          "We open your workspace; you add content with our guide",
          "We plan and run the rollout with you",
        ],
      },
      {
        label: "Pricing",
        values: ["Published monthly or annual price", "Implementation fee, then license and maintenance"],
      },
      {
        label: "Support",
        values: [
          "Chat and email, with priority support on Annual",
          "A maintenance agreement written for your scope",
        ],
      },
    ],
  },
  build: {
    eyebrow: "What we can build",
    title: "Custom work, scoped before it starts",
    items: [
      {
        title: "Connections to your systems",
        body: "Link Repskill to the CRM, HR, or reporting tools you already run. We check each system first, then quote it.",
      },
      {
        title: "Your own workflow",
        body: "Approval steps, assignments, and reports that follow how your sales organization is structured.",
      },
      {
        title: "Your buyers and scorecards",
        body: "Practice scenarios, buyer personas, and scoring criteria prepared from your playbook and your products.",
      },
      {
        title: "Rollout and content",
        body: "We help interview your top performers, load your documents, and train the people who will run Repskill.",
      },
    ],
  },
  process: {
    eyebrow: "How it works",
    title: "From first call to daily use",
    lead: "You approve the scope and the price before any work starts.",
    steps: [
      { title: "Discovery", body: "We learn your sales process, systems, and security requirements." },
      { title: "Scope and quote", body: "You get a written scope, a timeline, and the implementation fee." },
      { title: "Build and pilot", body: "We build, then run it with one team and fix what they find." },
      {
        title: "Rollout and maintenance",
        body: "Every team comes on board, and we maintain it under the agreement.",
      },
    ],
  },
  security: {
    eyebrow: "Control and security",
    title: "What your IT team will ask about",
    lead: "These are in the platform today, on every plan.",
    items: [
      {
        title: "Separate company data",
        body: "Each company's knowledge lives in its own store and is never mixed with another company's.",
      },
      {
        title: "Approval before the AI uses it",
        body: "Articles and files stay out of answers, role plays, and scores until they are approved.",
      },
      {
        title: "Roles and folder access",
        body: "Five roles, plus folders you can limit to certain groups or people.",
      },
      {
        title: "Secure sign-in",
        body: "Sign in with Google or Microsoft, or with a password and optional two-factor.",
      },
      {
        title: "A record of decisions",
        body: "Approvals and key admin actions are recorded with who did them and when.",
      },
      {
        title: "Daily backups",
        body: "The database is backed up every day, with a copy kept in a separate location.",
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Before you talk to us",
    items: [
      {
        question: "How is a custom solution priced?",
        answer:
          "There is an implementation fee for the agreed scope, then a license and a maintenance fee. You receive a written quote before any work starts.",
      },
      {
        question: "Can we start with the subscription and add custom work later?",
        answer:
          "Yes. Your content, people, and practice history stay in the same workspace when custom work is added.",
      },
      {
        question: "Will you complete our security questionnaire?",
        answer:
          "Yes, send it before or after the first call. If you need something we do not offer today, we will say so before you sign.",
      },
      {
        question: "Is our knowledge visible to other companies?",
        answer:
          "No. Each company has a separate knowledge store, and other companies cannot open your content. Authorized Repskill staff can access a workspace for support.",
      },
    ],
  },
  talk: {
    eyebrow: "Talk to us",
    title: "Tell Us How Your Sales Team Works",
    highlight: "Your Sales Team",
    lead: "Write to us about your process, your systems, and your open questions. We will reply with what is standard, what is custom, and what we would not build.",
    demo: { text: "Want to see the product first?", link: { label: "Book a demo", href: "/book-demo/" } },
    form: {
      source: "repskill.ai/enterprise",
      type: "enterprise",
      subject: "Enterprise inquiry",
      fields: {
        name: "Your Name",
        email: "Work Email",
        company: "Company",
        message: "What do you need?",
        messagePlaceholder: "For example: 200 sales reps in 12 branches, and a connection to our CRM",
      },
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid work email.",
        company: "Please enter your company.",
        message: "Please tell us what you need.",
        messageShort: "A little more detail would help.",
      },
      submit: "Send Message",
      consent: "By submitting, you agree to be contacted by Repskill about your request.",
      success: {
        title: "Thank you. Your message has been sent.",
        body: "Our team will reply to your work email.",
      },
      error: `Your message was not sent. Please try again, or email ${contactEmail}.`,
    },
  },
};
