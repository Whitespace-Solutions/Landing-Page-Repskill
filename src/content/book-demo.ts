import { contactEmail } from "@/config/site";

/** Konten halaman Book Demo. Formulir 3 langkah (data diri → tim → pilih jadwal) adalah fokus visual utama halaman. */

type BookingText = {
  calLink: string;
  skip: string;
  /** Setelah jadwal terpesan. `step` = nama langkah 3 yang baru, `{time}` = tanggal dan jamnya */
  booked: { step: string; title: string; text: string };
  /**
   * Pengantar sendiri di atas kalender, yang dibuka di zona `timeZone` (pengunjung bisa menggantinya di Cal.com). Judul dan penjelasan Cal.com (Bahasa Inggris, diatur
   * di Cal.com) tetap tampil: tanpa itu tanggal dan jam yang dipilih ikut hilang di layar terakhir.
   */
  intro?: { text: string; timeZone: string };
};

export const bookDemoPage = {
  metadata: {
    title: "Book a Demo",
    description:
      "Share a few details about your team, then pick a time that works for you. It takes less than a minute.",
  },
  /** Asal formulir di email ke tim */
  source: "repskill.ai/book-demo",
  eyebrow: "Book Demo",
  /** `\n` = patah baris di HP saja (dua baris); mulai `sm` jadi spasi biasa */
  title: "Let's Talk About Your\nSales Capability",
  lead: "Share a few details about your team, then pick a time that works for you. It takes less than a minute.",
  expectationsLabel: "WHAT TO EXPECT",
  expectations: [
    "A conversation about your sales team and goals",
    "A walkthrough of Capture Knowledge, Learn Knowledge, and Practice",
    "A recommended approach for your organization",
  ],
  form: {
    steps: ["Your details", "Your team", "Pick a time"],
    /** `{n}` = langkah sekarang, `{total}` = jumlah langkah */
    progress: "Step {n} of {total}",
    contact: {
      title: "Tell us about you",
      email: "Work Email",
      firstName: "First Name",
      lastName: "Last Name",
      company: "Company",
      next: "Next",
    },
    team: {
      title: "About your team",
      customerType: {
        label: "Who are your customers, mostly?",
        options: ["Corporate (large companies)", "Business (small and medium companies)", "Individual"],
      },
      industry: {
        label: "Industry",
        options: [
          "Automotive",
          "Property",
          "Insurance",
          "Healthcare & medical devices",
          "Food & beverage",
          "Retail & consumer goods",
          "Financial services",
          "Other",
        ],
      },
      reps: {
        label: "Number of sales reps",
        options: ["1–10", "11–30", "31–100", "101–500", "500+"],
      },
      source: {
        label: "How did you hear about us?",
        options: [
          "Google search",
          "ChatGPT, Gemini, or another AI tool",
          "LinkedIn",
          "Instagram",
          "Friend or colleague",
          "Event or webinar",
          "Other",
        ],
      },
      back: "Back",
      submit: "Get a Demo",
    },
    errors: {
      email: "Please enter a valid work email.",
      firstName: "Please enter your first name.",
      lastName: "Please enter your last name.",
      company: "Please enter your company.",
      customerType: "Please choose who your customers are.",
      industry: "Please choose your industry.",
      reps: "Please choose the size of your team.",
    },
    sending: "Sending…",
    consent: "By submitting, you agree to be contacted by Repskill about your request.",
    error: `Your request was not sent. Please try again, or email ${contactEmail}.`,
    /** Setelah langkah 2 data lead sudah terkirim; ini hanya bila pengunjung tidak memilih jadwal. */
    requested: {
      title: "Thank you. Your request has been received.",
      body: "Our team will be in touch soon to arrange your demo.",
    },
  },
  /**
   * Langkah 3: halaman booking Cal.com (terhubung ke Google Calendar yang memandu demo). Jam yang tampil = jam kosong di
   * kalender itu; acara 30 menit, link Google Meet, email konfirmasi dan link ganti jadwal/batal dibuat oleh Cal.com.
   * `calLink` = bagian link setelah `cal.com/`, mis. `https://cal.com/repskill/intro-call` → `repskill/intro-call`.
   * Kosong = build gagal.
   */
  booking: {
    calLink: "repskill-demo/30min",
    skip: "Skip for now, contact me by email",
    booked: {
      step: "Done",
      title: "Your demo is booked",
      text: "{time}. The invitation has been sent to your email.",
    },
  } as BookingText,
};

/** Isi halaman Book Demo dalam satu bahasa. Versi Bahasa Indonesia: `src/content/id/book-demo.ts`. */
export type BookDemoPage = typeof bookDemoPage;
