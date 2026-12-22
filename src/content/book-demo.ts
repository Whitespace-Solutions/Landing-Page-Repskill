/** Konten halaman Book Demo. Formulir 3 langkah (data diri → tim → pilih jadwal) adalah fokus visual utama halaman. */

export const bookDemoPage = {
  eyebrow: "Book Demo",
  /** `\n` = patah baris di HP saja (dua baris); mulai `sm` jadi spasi biasa */
  title: "Let's Talk About Your\nSales Capability",
  lead: "Share a few details about your team, then pick a time that works for you. It takes less than a minute.",
  expectations: [
    "A conversation about your sales team and goals",
    "A walkthrough of Capture Knowledge, Learn Knowledge, and Practice",
    "A recommended approach for your organization",
  ],
  form: {
    steps: ["Your details", "Your team", "Pick a time"],
    contact: { title: "Tell us about you", next: "Next" },
    team: {
      title: "About your team",
      businessModel: {
        label: "Business model",
        options: ["B2B", "B2C", "Both B2B and B2C"],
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
        options: ["Google search", "LinkedIn", "Instagram", "Friend or colleague", "Event or webinar", "Other"],
      },
      back: "Back",
      submit: "Get a Demo",
    },
    sending: "Sending…",
    consent: "By submitting, you agree to be contacted by Repskill about your request.",
    error: "Something went wrong. Please try again in a moment.",
    /** Setelah langkah 2 data lead sudah terkirim; ini hanya bila pengunjung tidak memilih jadwal. */
    requested: {
      title: "Thank you. Your request has been received.",
      body: "Our team will be in touch soon to arrange your demo.",
    },
  },
  /**
   * Langkah 3: halaman booking Google Calendar milik akun yang memandu demo. Jam yang tampil = jam kosong di kalender
   * itu; acara 30 menit, link Google Meet dan email konfirmasi dibuat oleh Google. Kosong = build gagal.
   * Link: Google Calendar → halaman booking → Share → Website embed → salin isi `src` (berakhiran `?gv=true`).
   */
  booking: {
    url: "",
    frameTitle: "Pick a time with the Repskill team",
    skip: "Skip for now, contact me by email",
  },
};
