import { LanguageOffer } from "@/components/layout/language-offer";
import { RootDocument, rootMetadata } from "@/components/layout/root-document";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata = rootMetadata("en");

/** Layout akar situs berbahasa Inggris: header + konten + footer. Halaman Bahasa Indonesia: `src/app/id/layout.tsx`. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument locale="en">
      <SiteHeader />
      <LanguageOffer />
      <main>{children}</main>
      <SiteFooter />
    </RootDocument>
  );
}
