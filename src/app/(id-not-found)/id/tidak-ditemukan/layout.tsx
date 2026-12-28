import { RootDocument, rootMetadata } from "@/components/layout/root-document";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LocaleProvider } from "@/components/locale";
import { idFooterNav } from "@/content/id/navigation";

export const metadata = rootMetadata("id");

/** Layout akar sendiri: hanya di sini tautan ganti bahasa harus ke beranda, karena alamatnya tidak ada di bahasa mana pun. */
export default function IdNotFoundLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument locale="id">
      <LocaleProvider locale="id" otherHref="/">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter nav={idFooterNav} />
      </LocaleProvider>
    </RootDocument>
  );
}
