import type { Metadata } from "next";
import { RootDocument, rootMetadata } from "@/components/layout/root-document";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LocaleProvider } from "@/components/locale";
import { idHome } from "@/content/id/routes";
import { NotFound } from "@/components/sections/shared/not-found";
import { siteConfig } from "@/config/site";

// Halaman ini tidak memakai layout mana pun (layout akarnya lebih dari satu), jadi judulnya ditulis lengkap di sini
export const metadata: Metadata = { ...rootMetadata("en"), title: `Page not found | ${siteConfig.name}` };

export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <LocaleProvider locale="en" otherHref={idHome.href}>
        <SiteHeader />
        <main>
          <NotFound
            title="This page doesn't exist"
            lead="Check the address for a typo, or start again from the home page."
            home={{ label: "Back to home", href: "/" }}
          />
        </main>
        <SiteFooter />
      </LocaleProvider>
    </RootDocument>
  );
}
