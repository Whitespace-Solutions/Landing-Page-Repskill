import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` menghasilkan folder `out/` berisi HTML/CSS/JS
  // yang bisa di-host di mana saja (Netlify, Cloudflare Pages, cPanel, S3).
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Dua layout akar (Inggris dan `/id`), jadi 404 punya dokumennya sendiri: `src/app/global-not-found.tsx`
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
