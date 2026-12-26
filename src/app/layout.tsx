import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/motion/motion-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { contactEmail, siteConfig } from "@/config/site";
import "./globals.css";

// Typeface resmi brand (brand guideline hal. 23)
const jakarta = localFont({
  // Plus Jakarta Sans (lisensi OFL), disimpan di repo supaya build tidak bergantung pada server Google
  src: "../assets/fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: AI Sales Role Play and Coaching for Indonesian Teams`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // "./" = alamat halaman itu sendiri, jadi tiap halaman dapat canonical dan og:url yang benar tanpa ditulis satu per satu
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: "./",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: `${siteConfig.name} — ${siteConfig.tagline}` },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jakarta.variable}>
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
                description: siteConfig.description,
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
