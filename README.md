# Repskill Website

Website marketing Repskill. **Make Sales Expertise Scalable.**

Stack: **Next.js 16** (App Router, static export) · **React 19** · **TypeScript** · **Tailwind CSS v4** · **Motion** (animasi)

## Menjalankan di komputer

Butuh Node.js 22 (lihat `.nvmrc`).

```bash
npm install        # sekali saja
npm run dev        # http://localhost:3000, auto-reload saat file diubah
```

| Perintah            | Fungsi                                                |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Server development                                    |
| `npm run build`     | Build static site ke folder `out/`                    |
| `npm run preview`   | Menyajikan folder `out/` secara lokal (setelah build) |
| `npm run lint`      | Cek kode dengan ESLint                                |
| `npm run typecheck` | Cek tipe TypeScript                                   |
| `npm run format`    | Rapikan format kode (Prettier)                        |

## Struktur folder

```
.
├── .github/workflows/
│   ├── ci.yml              # Lint + typecheck + build di setiap Pull Request
│   └── deploy.yml          # Push ke main → build → deploy otomatis
├── docs/
│   ├── brand/              # Brand guideline (PDF) + file logo asli
│   └── legacy/             # Website lama (bundle HTML + tiap halaman yang sudah dibongkar) — referensi konten
├── public/                 # File statis yang disajikan apa adanya (robots, og-image, dll.)
└── src/
    ├── app/                # Routing (1 folder = 1 URL)
    │   ├── (site)/         # Halaman Bahasa Inggris: layout akar (lang="en") + header + footer
    │   │   ├── page.tsx                       # /                       Home
    │   │   ├── features/practice/             # /features/practice/
    │   │   ├── features/capture-knowledge/    # /features/capture-knowledge/
    │   │   ├── features/learn-knowledge/      # /features/learn-knowledge/
    │   │   ├── success-stories/               # /success-stories/
    │   │   ├── success-stories/[slug]/        # /success-stories/bamms/, /recharge/, /asco/, /trilogy/
    │   │   ├── pricing/                       # /pricing/
    │   │   ├── about/                         # /about/
    │   │   └── book-demo/                     # /book-demo/
    │   ├── id/             # Halaman Bahasa Indonesia, dengan layout akar sendiri (lang="id")
    │   ├── globals.css     # Design token brand (warna, font) untuk Tailwind
    │   ├── global-not-found.tsx  # Halaman 404
    │   ├── sitemap.ts / robots.ts
    │   └── icon.png        # Favicon
    ├── assets/brand/       # Logo yang di-import oleh komponen
    ├── components/
    │   ├── layout/         # RootDocument (<html>, font, metadata SEO, provider animasi), SiteHeader, SiteFooter
    │   ├── mockups/        # Ilustrasi UI produk (chat AI, learning path, feedback, …) dari data
    │   ├── motion/         # Primitive animasi: Reveal, Stagger, AnimatedBar, MotionProvider
    │   ├── sections/       # Blok besar per halaman (home/, features/, pricing/, …) + shared/
    │   └── ui/             # Komponen kecil reusable: Button, Section, SectionHeader, Eyebrow
    ├── config/site.ts      # Nama, tagline, URL situs
    ├── content/            # SEMUA teks & data (navigasi, isi halaman) — terpisah dari layout
    └── lib/                # Helper (cn, dll.)
```

### Mengubah konten

Semua teks ada di `src/content/`. Ubah di sana, tidak perlu menyentuh komponen.

| File                                       | Isi                                                              |
| ------------------------------------------ | ---------------------------------------------------------------- |
| `navigation.ts`                            | Menu header, footer, dan daftar URL untuk sitemap                |
| `home.ts`                                  | Home                                                             |
| `features.ts`                              | Practice, Capture Knowledge, Learn Knowledge                     |
| `success-stories.ts`                       | Data tiap klien (bamms, ReCharge, ASCO, Trilogy)                 |
| `clients.ts`                               | Logo di section Our Clients (termasuk klien tanpa success story) |
| `success-stories-page.ts`                  | Halaman induk Success Stories                                    |
| `pricing.ts` / `about.ts` / `book-demo.ts` | Halaman masing-masing                                            |
| `id/`                                      | Semua halaman Bahasa Indonesia, termasuk menu dan footernya      |

**Menambah success story baru:** tambahkan satu objek di `success-stories.ts`. Halaman, kartu, logo klien, menu, dan
sitemap ikut terbuat otomatis. Set `draft: false` setelah kontennya disetujui klien (badge "Draft content" akan hilang).

### Menambah halaman baru

1. Buat `src/app/(site)/<nama-url>/page.tsx` → otomatis tersedia di `/<nama-url>/`.
2. Taruh teksnya di `src/content/<nama-halaman>.ts`, section-nya di `src/components/sections/<nama-halaman>/`.
3. Daftarkan link-nya di `src/content/navigation.ts` (header, footer, dan sitemap ikut berubah).
4. Ikuti pola di [`docs/design-system/`](docs/design-system/).

### Dua bahasa, satu desain

Setiap halaman Inggris punya terjemahan di alamat yang sama dengan awalan `/id` (`/pricing/` → `/id/pricing/`), kecuali
Success Stories. Kedua halaman merender komponen yang sama; yang berbeda hanya teksnya.

- **Mengubah teks:** ubah di `src/content/<halaman>.ts` dan terjemahannya di `src/content/id/<halaman>.ts`.
- **Halaman baru:** buat juga `src/app/id/<nama-url>/page.tsx`, lalu tambahkan alamat Inggrisnya ke `translatedRoutes` di
  `src/content/navigation.ts` dan tautannya ke `src/content/id/navigation.ts`. Tautan ganti bahasa ("ID" / "EN") dan
  `hreflang` di sitemap mengikuti sendiri.
- **Tautan di teks Indonesia** selalu lewat `idHref("/alamat-inggris/")`.
- **Halaman yang hanya ada dalam Bahasa Indonesia** (AI Role Play Sales, Contoh Dialog, Cara Memilih Platform) didaftarkan di
  `idPages` (`src/content/id/routes.ts`); footer, kartu "Baca juga", dan sitemap mengambil dari sana.
- Penjelasan tentang Repskill di halaman Indonesia selalu diambil dari `src/content/id/site.ts`. Nama menu dan tombol aplikasi
  memakai kata yang tampil di aplikasi versi Indonesia.

### Setelah deploy: beri tahu Bing (IndexNow)

`node scripts/indexnow.mjs` mengirim semua alamat di sitemap yang sedang live ke IndexNow (dipakai Bing dan Copilot; Google
tidak memakainya). Jalankan setelah situs live menampilkan versi baru. Kuncinya memang publik: berkas `.txt` di `public/`.

### Formulir (Book Demo, Talk to Us, Feature Request)

Website ini statis, jadi ketiga formulir dikirim ke **Web3Forms**, yang meneruskannya ke email yang didaftarkan saat
membuat access key (lihat dan ubah penerimanya di dashboard web3forms.com). Access key
ada di `src/lib/submit-form.ts` (memang publik) dan bisa diganti lewat GitHub variable **`WEB3FORMS_KEY`**. Untuk
memakai penerima lain (Formspree, HubSpot, API sendiri; POST JSON), isi variable **`FORM_ENDPOINT`**. Web3Forms
menolak kiriman dari server/terminal; tes lewat browser.

Book Demo mengirim satu email, **New demo request**, setelah langkah 2; jadwalnya dipilih di Cal.com, yang mengirim undangannya
sendiri. Talk to Us (`/enterprise/#talk`) hanya mengirim email, tanpa jadwal.

### Animasi

- `<Reveal>` — fade + naik saat elemen masuk layar.
- `<Stagger>` + `<StaggerItem>` — anak-anaknya muncul berurutan.
- Semua animasi otomatis nonaktif bila pengguna memilih "reduce motion" di OS-nya.

### Warna brand (class Tailwind)

`brand-orange` · `brand-grey` (Shadow Grey) · `brand-amber` (Amber Gold) · `brand-linen` (Soft Linen) · `brand-charcoal` ·
`line` (Cool Gray) · `surface`
→ contoh: `bg-brand-orange`, `text-brand-charcoal`, `border-line`. Sumber: `docs/brand/repskill-brand-guidelines.pdf`.

## Deployment (GitHub Actions)

> **Hosting utama sekarang Railway** — lihat bagian **Auto deploy ke Railway** di bawah. Alur GitHub Pages di bagian ini
> tinggal cadangan manual (`deploy-pages.yml`, Actions → Run workflow) dan tidak jalan otomatis lagi.

Alur GitHub Pages: lint → typecheck → build → publish ke **GitHub Pages**.

Setup sekali:

1. Push repo ini ke GitHub.
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. (Opsional, custom domain) Settings → Pages → Custom domain → isi domain, lalu arahkan DNS sesuai petunjuk GitHub.
   Tambahkan juga variable repo `SITE_URL` (Settings → Secrets and variables → Actions → Variables), mis. `https://repskill.ai`.

Progress deploy bisa dilihat di tab **Actions**. Deploy manual: Actions → Deploy → **Run workflow**.

> Hasil build adalah HTML/CSS/JS statis di `out/`, jadi bisa dipindah ke hosting lain (Cloudflare Pages, Netlify, Vercel,
> cPanel/FTP, S3) cukup dengan mengganti job `deploy` di `.github/workflows/deploy.yml`.

## Hosting di Railway

Selain GitHub Pages, situs ini bisa dijalankan di Railway lewat `Dockerfile` (build Next.js static export, lalu disajikan
Caddy memakai `Caddyfile`). Project Railway: **repskill-landing**, service **landing**.

- Variable service `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_LOGIN_URL`, `NEXT_PUBLIC_FORM_ENDPOINT`, `NEXT_PUBLIC_WEB3FORMS_KEY`
  dipakai saat build (sama dengan GitHub variable di atas). Ubah variable lalu **redeploy**, karena nilainya ditanam saat build.
- Harga di `/pricing/` dan `/id/pricing/` tidak ada di kode: dimuat dari `GET https://app.repskill.ai/api/public/pricing` (daftar harga yang Super Admin publikasikan), sekali saat build (supaya ada di HTML untuk mesin pencari) dan sekali di browser (supaya pengunjung selalu melihat harga terbaru). Setelah harga diubah, deploy ulang supaya angka di HTML ikut berubah. Backend tidak terjangkau saat build = build tetap jalan, HTML tanpa angka. Untuk menunjuk ke backend lain (mis. staging) isi `NEXT_PUBLIC_PRICING_API_URL` saat build atau dev; belum ada harga yang dipublikasikan = halaman menampilkan Talk to Us.
- Deploy manual dari komputer: `railway up --service landing`.
- Jalankan container lokal: `docker build -t repskill-web . && docker run -p 8080:8080 repskill-web`.

## Auto deploy ke Railway

Alur: **Pull Request** → `CI` (lint, typecheck, build, build image Docker + cek route) → merge ke `main` →
`Deploy` (ulang CI → `railway up` → cek halaman live). Kalau CI merah, deploy tidak jalan. Railway hanya memindahkan
traffic ke container baru setelah sehat, jadi rilis yang rusak tidak menggantikan versi yang sedang live.

Setup sekali (perlu admin repo):

1. Railway → project **repskill-landing** → **Settings → Tokens → New Token** (environment `production`) → salin.
2. GitHub repo → **Settings → Secrets and variables → Actions** → secret **`RAILWAY_TOKEN`** = token tadi;
   tab Variables → **`SITE_URL`** = `https://landing.repskill.ai`.
3. Railway → service **landing → Settings → Source**: pastikan **tidak** terhubung ke repo GitHub (kalau terhubung,
   setiap push ter-deploy dua kali dan melewati CI). Cukup _Disconnect_.
4. Disarankan: GitHub → **Settings → Branches → Add rule** untuk `main`: _Require a pull request_ dan _Require status
   checks_ (`verify`, `container`). Atau **Settings → Environments → production → Required reviewers** untuk
   persetujuan manual sebelum deploy.

Rollback cepat: Railway → service → **Deployments** → deploy sebelumnya → **Redeploy**.
