import type { Metadata } from "next";
import { RootDocument, rootMetadata } from "@/components/layout/root-document";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";

// Halaman ini tidak memakai layout mana pun (layout akarnya lebih dari satu), jadi judulnya ditulis lengkap di sini
export const metadata: Metadata = { ...rootMetadata("en"), title: `Page not found | ${siteConfig.name}` };

export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <SiteHeader />
      <main>
        <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
          <Eyebrow>404</Eyebrow>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">This page doesn&apos;t exist</h1>
          <p className="max-w-xl text-lg text-brand-charcoal">
            Check the address for a typo, or start again from the home page.
          </p>
          <ButtonLink href="/" size="lg" withArrow>
            Back to home
          </ButtonLink>
        </Container>
      </main>
      <SiteFooter />
    </RootDocument>
  );
}
