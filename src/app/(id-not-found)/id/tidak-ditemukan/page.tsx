import type { Metadata } from "next";
import { NotFound } from "@/components/sections/shared/not-found";
import { idHome } from "@/content/id/routes";

// Caddy menampilkan halaman ini, dengan status 404, untuk alamat di bawah /id/ yang tidak ada (lihat `Caddyfile`)
export const metadata: Metadata = { title: "Halaman tidak ditemukan", robots: { index: false } };

export default function IdNotFound() {
  return (
    <NotFound
      title="Halaman ini tidak ada"
      lead="Periksa lagi alamatnya, atau mulai dari beranda."
      home={{ label: "Kembali ke beranda", href: idHome.href }}
    />
  );
}
