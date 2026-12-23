/** Tipe data konten bersama. Halaman dibangun dari data ini, bukan teks yang ditulis langsung di komponen. */
import type { StaticImageData } from "next/image";

export type Link = { label: string; href: string };

export type Status = "done" | "now" | "todo" | "none";

/** Ilustrasi mockup UI produk (lihat docs/design-system/08-imagery.md). */
export type MockupData =
  | {
      type: "chat";
      title: string;
      meta?: string;
      messages: { side: "left" | "right"; label: string; text: string }[];
      chips?: { text: string; tone: "good" | "next" }[];
    }
  | {
      type: "checklist";
      title: string;
      meta?: string;
      /** 0–100 */
      progress?: number;
      items: { label: string; meta: string; status: Status }[];
    }
  | {
      type: "bars";
      title: string;
      meta?: string;
      items: { label: string; value: number; tone: "strength" | "gap"; tag: string }[];
      note?: { label: string; text: string };
    }
  | { type: "knowledge-universe"; center?: string }
  | { type: "governance"; title: string; items: { label: string; meta: string; status: Status }[] }
  | {
      /** Antrean approval Content Manager: konten menunggu review, dengan asal & tombol (tampilan saja) */
      type: "approval-queue";
      title: string;
      /** Badge kanan atas, mis. "3 waiting" */
      badge: string;
      items: { title: string; source: string; note: string }[];
      /** Label tombol utama & sekunder di tiap item (tampilan saja, bukan tautan) */
      actions: [string, string];
      note?: { label: string; text: string };
    }
  | {
      /** Team Dashboard manajer: satu baris per rep (inisial, jumlah latihan, band terakhir, tren) */
      type: "team";
      title: string;
      meta?: string;
      items: {
        name: string;
        /** mis. "14 role plays · On track" */
        meta: string;
        band: string;
        /** mis. "↗ Improving" */
        trend: string;
        /** `alert` = butuh coaching (oranye), `good` = amber, `steady` = netral */
        tone: "good" | "steady" | "alert";
      }[];
      note?: string;
    }
  | { type: "quote"; role: string; parts: { text: string; highlight?: boolean }[]; tags: string[] }
  | {
      /** Komposisi hero: foto heksagon + kartu kutipan top performer + pop-up produk yang melayang */
      type: "persona-scene";
      image: StaticImageData;
      /** Kartu kanan atas: lingkaran `badge` (mis. "TP", "AI") + `kicker` oranye + `role`, isi, lalu label + tag */
      quote: {
        badge: string;
        kicker: string;
        role: string;
        parts: { text: string; highlight?: boolean }[];
        /** Isi diapit tanda kutip (kutipan orang) */
        quoted?: boolean;
        footerLabel: string;
        tags: string[];
      };
      /** Maks. 2: yang pertama di bawah kartu, yang kedua di kiri bawah menumpuk foto */
      popups: {
        icon: "mic" | "document" | "path" | "check" | "chart";
        label: string;
        text: string;
        live?: boolean;
      }[];
    }
  | { type: "structure"; title: string; status: string; fields: { label: string; value: string }[] }
  | {
      /** Layar aplikasi berurutan (WebP di `src/assets/images/app/`), lihat `ProductTour` */
      type: "tour";
      steps: TourStep[];
    }
  | {
      /** Pemakaian token per area, meniru kartu "Where tokens go" di halaman Team tokens platform */
      type: "token-usage";
      title: string;
      meta: string;
      /** `share` = persen dari total, sekaligus panjang bar */
      items: { label: string; tokens: string; share: number }[];
      /** Label tombol (tampilan saja, bukan tautan) */
      action?: string;
    }
  | {
      /** Screenshot produk (WebP di `src/assets/images/app/`) */
      type: "screenshot";
      image: StaticImageData;
      /** Deskripsi isi screenshot untuk pembaca layar */
      alt: string;
    };

/** Satu layar aplikasi (daftarnya di `screens.ts`). `phone` = versi persegi untuk layar kecil; tanpa ini `image` dipotong dari kiri atas. */
export type AppScreenData = { image: StaticImageData; phone?: StaticImageData; alt: string };

export type TourStep = AppScreenData & { label: string };

export type PageHeroData = {
  eyebrow: string;
  title: string;
  /** Frasa di dalam `title` yang diwarnai oranye */
  highlight?: string;
  lead: string;
  primary?: Link;
  secondary?: Link;
  visual?: MockupData;
  /** `side`: tanpa visual, judul di kiri dan lead di kanan (rata bawah) di lg+. Default `stack`. */
  layout?: "stack" | "side";
};

export type FeatureBlockData = {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  points?: string[];
  link?: Link;
  visual: MockupData;
  /** Lanjutan blok sebelumnya di halaman fitur: latar & sisi visual sama, tanpa jarak atas penuh (mis. Scenario Studio setelah AI Role Play) */
  continued?: boolean;
  /** Contoh panggilan yang bisa diputar, tepat di bawah gambarnya (`CallSample`) */
  callSample?: boolean;
};

export type FaqData = { eyebrow: string; title: string; items: { question: string; answer: string }[] };

/** CTA penutup (`FinalCta`). `primary` default ke `primaryCta` (Book Demo). */
export type CtaData = {
  eyebrow?: string;
  title: string;
  /** Frasa di dalam `title` yang diwarnai oranye */
  highlight?: string;
  body: string;
  primary?: Link;
  secondary?: Link;
};

/** Formulir pesan yang terkirim sebagai email ke tim (`MessageForm`). `fields.company` kosong = tanpa kolom perusahaan. */
export type MessageFormData = {
  /** Asal dan jenis pesan di email, mis. "repskill.ai/enterprise" */
  source: string;
  type: string;
  /** Awal judul email; nama (dan perusahaan) pengirim ditambahkan di belakangnya */
  subject: string;
  fields: { name: string; email: string; company?: string; message: string; messagePlaceholder: string };
  errors: { name: string; email: string; company?: string; message: string; messageShort: string };
  submit: string;
  consent?: string;
  success: { title: string; body: string };
  error: string;
};

export type Step = { name: string; message: string; tag?: string; href?: string };

export type StepsData = {
  id?: string;
  eyebrow: string;
  title: string;
  body?: string;
  steps: Step[];
  note?: string;
};
