"use client";

import { useEffect, useRef } from "react";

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
    // Penyimpanan browser yang diblokir melempar error: formulir tetap jalan, hanya isiannya tidak ikut
    const take = () => {
      try {
        const saved = sessionStorage.getItem(key);
        sessionStorage.removeItem(key);
        return saved ? (JSON.parse(saved) as T) : null;
      } catch {
        return null;
      }
    };
    const save = () => {
      if (latest.current.draft === null) return;
      try {
        sessionStorage.setItem(key, JSON.stringify(latest.current.draft));
      } catch {}
    };
    const saved = take();
    if (saved) latest.current.restore(saved);
    window.addEventListener("pagehide", save);
    // Kembali lewat tombol Back: halaman lama tampil lagi lengkap dengan isiannya, jadi simpanannya tidak dipakai
    window.addEventListener("pageshow", take);
    return () => {
      window.removeEventListener("pagehide", save);
      window.removeEventListener("pageshow", take);
    };
  }, [key]);
}
