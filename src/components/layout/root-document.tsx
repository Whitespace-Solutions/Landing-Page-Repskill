import type { Metadata } from "next";
import localFont from "next/font/local";
import type { Locale } from "@/components/locale";
import { MotionProvider } from "@/components/motion/motion-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { contactEmail, siteConfig } from "@/config/site";
import { idSite } from "@/content/id/site";
import "@/app/globals.css";

// Typeface resmi brand (brand guideline hal. 23)
const jakarta = localFont({
  // Plus Jakarta Sans (lisensi OFL), disimpan di repo supaya build tidak bergantung pada server Google
  src: "../../assets/fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

const words = {
  en: {
    title: `${siteConfig.name}: AI Sales Role Play and Coaching for Indonesian Teams`,
    description: siteConfig.description,
    ogLocale: siteConfig.locale,
  },
  id: { title: idSite.title, description: idSite.description, ogLocale: idSite.ogLocale },
} satisfies Record<Locale, { title: string; description: string; ogLocale: string }>;

/** Metadata bawaan satu bahasa; tiap halaman mengisi judul dan deskripsinya sendiri di atas ini. */
export const rootMetadata = (locale: Locale): Metadata => ({
  metadataBase: new URL(siteConfig.url),
  title: {
    default: words[locale].title,
    template: `%s | ${siteConfig.name}`,
  },
  description: words[locale].description,
  // "./" = alamat halaman itu sendiri, jadi tiap halaman dapat canonical dan og:url yang benar tanpa ditulis satu per satu
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: "./",
    siteName: siteConfig.name,
    locale: words[locale].ogLocale,
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: `${siteConfig.name} — ${siteConfig.tagline}` },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
});

/**
 * `<html>` + `<body>` untuk semua layout akar: situs Inggris, halaman `/id`, dan 404. Dipisah per bahasa karena atribut
 * `lang` hanya bisa ditulis di layout akar.
 */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={jakarta.variable}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${siteConfig.url}/#organization`,
                name: siteConfig.name,
                url: siteConfig.url,
                logo: `${siteConfig.url}/logo.png`,
                email: contactEmail,
              },
              {
                "@type": "WebSite",
                "@id": `${siteConfig.url}/#website`,
                name: siteConfig.name,
                alternateName: ["Repskill AI", "repskill.ai"],
                url: siteConfig.url,
                publisher: { "@id": `${siteConfig.url}/#organization` },
              },
              {
                "@type": "SoftwareApplication",
                name: siteConfig.name,
                description: words[locale].description,
                url: siteConfig.url,
                applicationCategory: "BusinessApplication",
                operatingSystem: "Web",
                inLanguage: ["id", "en"],
                publisher: { "@id": `${siteConfig.url}/#organization` },
              },
            ],
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
