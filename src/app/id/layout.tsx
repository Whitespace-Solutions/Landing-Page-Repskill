import { RootDocument, rootMetadata } from "@/components/layout/root-document";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LocaleProvider } from "@/components/locale";
import { idFooterNav } from "@/content/id/navigation";

export const metadata = rootMetadata("id");

/** Layout akar halaman Bahasa Indonesia: kerangka yang sama dengan situs Inggris, dengan `lang="id"` dan menu sendiri. */
export default function IdLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument locale="id">
      <LocaleProvider locale="id">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter nav={idFooterNav} />
      </LocaleProvider>
    </RootDocument>
  );
}
