import Image from "next/image";
import Link from "next/link";
import logoReverse from "@/assets/brand/repskill-logo-reverse.png";
import { CurrentYear } from "@/components/layout/current-year";
import { LanguageLink } from "@/components/layout/language-link";
import { LoginLink } from "@/components/layout/login-link";
import { Container } from "@/components/ui/container";
import { Wireframe } from "@/components/ui/wireframe";
import { siteConfig } from "@/config/site";
import { showLegalLinks } from "@/config/visibility";
import { loginLink, siteFooterNav, type FooterNav } from "@/content/navigation";

export function SiteFooter({ nav = siteFooterNav }: { nav?: FooterNav }) {
  return (
    <footer className="relative overflow-hidden bg-brand-grey text-white">
      {/* Wireframe dekoratif di pojok kanan bawah, digeser 19% ke kanan dan ke bawah sehingga ±65% bentuknya terlihat.
          Berputar pelan; berhenti bila "reduce motion" aktif. Teks tetap di atasnya karena Container dirender
          setelahnya dengan `relative`. */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 w-[min(70%,280px)] translate-x-[19%] translate-y-[19%] text-brand-orange opacity-18 sm:w-[min(45%,340px)] lg:w-[min(28%,380px)]"
        aria-hidden
      >
        <Wireframe className="h-auto w-full motion-safe:animate-spin-slow" />
      </div>

      <Container className="relative py-16 lg:py-20">
        <div className="flex flex-wrap items-start justify-between gap-12">
          {/* Tombol Book Demo tidak diulang di sini: sudah ada di FinalCta tepat di atas footer dan di kolom GET STARTED. */}
          <div className="flex max-w-xs flex-col gap-5">
            <Link href={nav.home.href} aria-label={nav.home.label}>
              <Image src={logoReverse} alt="Repskill" className="h-auto w-[150px]" />
            </Link>
            <p className="text-lg font-semibold">{nav.tagline}</p>
          </div>

          <nav
            className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-4 sm:gap-x-8 lg:gap-x-12"
            aria-label="Footer"
          >
            {nav.groups.map((group) => (
              <div key={group.title} className="flex flex-col gap-3">
                <span className="text-xs font-bold tracking-[0.14em] text-brand-amber">{group.title}</span>
                {group.links.map((link) => {
                  const Anchor = link.href === loginLink.href ? LoginLink : Link;
                  return (
                    <Anchor
                      key={link.href + link.label}
                      href={link.href}
                      className="text-[15px] text-line/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Anchor>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-line/70">
          <span>
            © <CurrentYear built={new Date().getFullYear()} /> {siteConfig.name}
            {`. ${nav.rights}`}
          </span>
          {showLegalLinks && (
            <nav className="flex gap-6" aria-label="Legal">
              {nav.legal.map((link) => (
                <a key={link.href} href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              ))}
            </nav>
          )}
          <LanguageLink className="-my-3 py-3 transition-colors hover:text-white" />
        </div>
      </Container>
    </footer>
  );
}
