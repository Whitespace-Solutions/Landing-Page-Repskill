/** Konten halaman Pricing. */
import type { StaticImageData } from "next/image";
import learnPortrait from "@/assets/images/cta/learn-portrait.webp";
import { showSuccessStories } from "@/config/visibility";
import type { TwoWayTableData } from "@/components/sections/shared/two-way-table";
import type { VisualCtaLayout } from "@/components/sections/shared/visual-cta";
import type { PricingResult } from "@/lib/public-pricing";
import { primaryCta, talkToUs } from "./navigation";
import type { CtaData, FaqData, Link, PageHeroData } from "./types";

/** Kata-kata section Plans dalam satu bahasa (versi Indonesia: `src/content/id/pricing.ts`). */
export type PlansText = {
  title: string;
  copy: PricingCopy;
  loadingLabel: string;
  unavailable: PricingUnavailable;
};

/** Tabel perbandingan dalam satu bahasa */
export type ComparisonText = { eyebrow: string; title: string; lead: string } & TwoWayTableData;

/** Satu kolom paket yang siap dirender; angka dan fitur datang dari daftar harga yang dipublikasikan (lihat `src/lib/public-pricing.ts`). */
export type PricingPlan = {
  name: string;
  /** Label isi gelap di kanan nama, mis. "Recommended"; paket dengan badge memakai tombol primer */
  badge?: string;
  currency: string;
  price: string;
  period: string;
  /** Baris di bawah harga; `was` dicoret, `total` tebal, lalu `text` */
  billing: { text: string; was?: string; total?: string };
  /** Baris hemat di bawah billing */
  savings?: string;
  /** Boleh memakai `**tebal**` */
  features: string[];
  cta: Link;
};

/** Baris di bawah paket: harga credits tambahan. Hanya informasi, tanpa tombol: pembeliannya ada di dalam aplikasi, oleh admin. */
export type TokenAddOn = {
  title: string;
  body: string;
  /** Harga satuan; kosong bila tiap paket credits punya harga satuan yang berbeda */
  rate?: string;
  options: { credits: string; price: string }[];
  /** Kata di belakang jumlah, mis. "credits" */
  unit: string;
};

/** Kata-kata kartu harga. Tidak ada angka di sini: harga, credits, diskon, dan PPN datang dari backend (Super Admin → Plans & prices). */
export type PricingCopy = {
  monthly: { name: string; billing: string; credits: string; cta: string };
  annual: { name: string; billing: string; credits: string; cta: string };
  recommended: string;
  currency: string;
  period: string;
  /** `{amount}` rupiah hemat setahun, `{pct}` persen */
  saveYear: string;
  /** Promo bulanan: `{pct}` persen */
  savePct: string;
  /** `{pct}` = tarif PPN; tanpa tarif memakai `noteNoRate` */
  note: string;
  noteNoRate: string;
  /** Di bawah tombol paket: apa yang terjadi setelah diklik */
  ctaHint: string;
  addOn: { title: string; body: string; rate: string; unit: string };
  /** Pemisah ribuan untuk jumlah credits */
  thousands: "," | ".";
  /** Terjemahan daftar fitur dari Super Admin (yang ditulis dalam Bahasa Inggris); yang tidak terdaftar tampil apa adanya */
  features?: Record<string, string>;
  href: string;
};

/** Kartu pengganti harga (belum dipublikasikan atau gagal dimuat): jalur Book a demo, bukan angka lama. */
export type PricingUnavailable = {
  title: string;
  body: string;
  cta: Link;
  /** Alasan sebenarnya ditampilkan di bawah tombol */
  notPublished: string;
  /** Satu kalimat per penyebab; `{detail}` = jawaban asli server atau browser */
  failed: Record<Extract<PricingResult, { status: "unavailable" }>["cause"], string>;
};

export const pricingPage: {
  hero: PageHeroData;
  plans: PlansText;
  comparison: ComparisonText;
  faq: FaqData;
  cta: CtaData;
  ctaVisual: { image: StaticImageData; layout: VisualCtaLayout };
} = {
  hero: {
    eyebrow: "Pricing",
    title: "One Price for Your Whole Company",
    highlight: "Whole Company",
    lead: "Every plan includes unlimited team members. Pay monthly, or pay yearly and save.",
    layout: "side",
  },
  plans: {
    title: "Pricing",
    loadingLabel: "Loading prices",
    unavailable: {
      title: "Prices for your team",
      body: "Tell us about your team and we will send you the current prices.",
      cta: talkToUs,
      notPublished: "Prices are not published yet.",
      failed: {
        unreachable: "Could not load prices: the server cannot be reached ({detail})",
        refused: "Could not load prices: the server answered {detail}",
        unexpected: "Could not load prices: the server sent something unexpected ({detail})",
      },
    },
    copy: {
      recommended: "Recommended",
      currency: "Rp",
      period: "/month",
      monthly: {
        name: "Monthly",
        billing: "Billed monthly",
        credits: "**{credits}** credits per month",
        cta: "Choose Monthly",
      },
      annual: {
        name: "Annual",
        billing: "billed yearly",
        credits: "**{credits}** credits per year, released monthly",
        cta: "Choose Annual",
      },
      saveYear: "You save Rp {amount} a year ({pct}%)",
      savePct: "You save {pct}%",
      note: "Prices before PPN ({pct}%)",
      noteNoRate: "Prices before PPN",
      ctaHint: "Starts with a short call. No card needed.",
      addOn: {
        title: "Need more credits?",
        body: "Your admin adds them inside the app at any time. They stay as long as your subscription is active.",
        rate: "Rp {rate} per credit",
        unit: "credits",
      },
      thousands: ",",
      href: "/book-demo/",
    },
  },
  comparison: {
    eyebrow: "Feature Comparison",
    title: "Training vs. building capability",
    lead: "Training shares information. Repskill builds the skills that show up in real sales conversations.",
    topic: "What is compared",
    columns: ["Traditional training", "Repskill"],
    rows: [
      { label: "Material", values: ["The trainer's examples", "What your own top reps say and do"] },
      { label: "Who checks it", values: ["The trainer", "Your content manager, before anyone uses it"] },
      { label: "Practice", values: ["Role play with a coworker", "Voice calls with an AI buyer, any time"] },
      {
        label: "Feedback",
        values: ["General, at the end of class", "After every call, with the exact moment"],
      },
      { label: "Real meetings", values: ["Not covered", "Upload one and see what to fix first"] },
      {
        label: "After the session",
        values: ["It ends with the class", "Reps keep practicing, managers see progress"],
      },
    ],
  },
  /** Dipakai sampai Super Admin menerbitkan tanya-jawabnya sendiri (`PricingFaq`). */
  faq: {
    eyebrow: "Questions",
    title: "How pricing works",
    items: [
      {
        question: "Do we pay per person?",
        answer: "No. The price is for your whole company, and you can add as many team members as you need.",
      },
      {
        question: "What is a credit?",
        answer:
          "Credits pay for the AI's work, such as chat answers, role plays, call analysis, and content drafts.",
      },
      {
        question: "What uses the most credits?",
        answer:
          "Live voice calls, such as voice role plays and voice interviews. A live voice call usually uses more credits than a chat answer or a written draft, and a longer call uses more than a short one.",
      },
      {
        question: "What happens when we run out of credits?",
        answer:
          "The AI pauses and shows a message that says why. It works again as soon as credits are added. Your content and results stay where they are.",
      },
      {
        question: "Do credits expire?",
        answer:
          "Plan credits are for one month, and unused ones expire at the end of it. On Annual, one-twelfth is released each month. Top-up credits do not expire monthly; they stay while your subscription is active and end with it.",
      },
      {
        question: "How do we start?",
        answer:
          "Choose a plan and book a short call. We answer your questions, set up your workspace, and invite your first admin.",
      },
    ],
  },
  cta: {
    eyebrow: "Get Started",
    title: "Not Sure Which Plan Fits?",
    highlight: "Which Plan Fits?",
    body: "Tell us about your team. We will say which plan is enough, even when it is the smaller one.",
    primary: primaryCta,
    secondary: showSuccessStories ? { label: "Read Success Stories", href: "/success-stories/" } : undefined,
  },
  ctaVisual: { image: learnPortrait, layout: "learn" },
};
