"use client";

import { useEffect, useRef } from "react";

/** Lebih lama dari ini berarti pengunjung sempat pergi, bukan memuat ulang halaman. */
const RELOAD_MS = 60_000;

/**
 * Isian formulir tetap ada saat halaman dimuat ulang, terutama saat bahasa diganti: tiap bahasa punya layout akar sendiri,
 * jadi pindah bahasa selalu memuat ulang halaman. Isian ditulis ke tab ini hanya saat halaman ditinggalkan, lalu dihapus
 * begitu dibaca, jadi membuka formulir lagi dari menu tetap mulai dari awal. `draft` null = tidak ada yang disimpan.
 */
export function useReloadDraft<T>(key: string, draft: T | null, restore: (draft: T) => void) {
  const latest = useRef({ draft, restore });
  useEffect(() => {
    latest.current = { draft, restore };
  });

  useEffect(() => {
    // Penyimpanan browser yang diblokir atau isian yang rusak melempar error: formulir tetap jalan, mulai dari kosong
    const take = (apply?: (draft: T) => void) => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(key) ?? "null") as { at: number; draft: T } | null;
        sessionStorage.removeItem(key);
        if (saved && Date.now() - saved.at < RELOAD_MS) apply?.(saved.draft);
      } catch {}
    };
    const discard = () => take();
    const save = () => {
      if (latest.current.draft === null) return;
      try {
        sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), draft: latest.current.draft }));
      } catch {}
    };
    take(latest.current.restore);
    window.addEventListener("pagehide", save);
    // Kembali lewat tombol Back: halaman lama tampil lagi lengkap dengan isiannya, jadi simpanannya tidak dipakai
    window.addEventListener("pageshow", discard);
    return () => {
      window.removeEventListener("pagehide", save);
      window.removeEventListener("pageshow", discard);
    };
  }, [key]);
}
