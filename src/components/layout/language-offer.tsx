"use client";

import { LanguageLink } from "@/components/layout/language-link";
import { ArrowRight } from "@/components/ui/button";
import { closeLanguageOffer, languageOfferScript } from "@/lib/language-offer";

/** Pita di bawah header situs Inggris, hanya untuk browser berbahasa Indonesia. */
export function LanguageOffer() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: languageOfferScript }} />
      <div
        lang="id"
        className="hidden items-center justify-center gap-1 border-b border-line bg-brand-linen px-2 in-data-offer-id:flex"
      >
        <LanguageLink className="inline-flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-brand-grey transition-colors hover:text-brand-orange-deep">
          Baca dalam Bahasa Indonesia
          <ArrowRight size={16} />
        </LanguageLink>
        <button
          type="button"
          onClick={closeLanguageOffer}
          aria-label="Tutup"
          className="flex size-11 items-center justify-center rounded-lg text-brand-charcoal transition-colors hover:text-brand-orange-deep"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </>
  );
}
