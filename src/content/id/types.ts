/** Bentuk data section yang hanya dipakai halaman `/id`. Tampilannya di `src/components/sections/id/id-sections.tsx`. */

type Header = { eyebrow: string; title: string; lead?: string };

/** Judul section + kisi butir berjudul. `ask` = baris tebal di bawahnya, mis. apa yang perlu diminta ke penyedia. */
export type Topics = Header & { items: { title: string; body: string; ask?: string }[] };

/** Langkah bernomor */
export type NumberedStepsData = Header & { steps: { title: string; body: string }[] };

/** Dialog lengkap: tiap giliran = kalimat pembeli, jawaban sales, dan penjelasannya */
export type DialogueData = Header & {
  scene: string;
  buyer: string;
  rep: string;
  whyLabel: string;
  turns: { buyer: string; rep: string; why: string }[];
};

/** Lembar penilaian yang bisa dicetak */
export type ScorecardData = Header & {
  print: string;
  blanks: string[];
  columns: { criterion: string; yes: string; no: string };
  rows: { criterion: string; hint: string }[];
  nextLabel: string;
};
