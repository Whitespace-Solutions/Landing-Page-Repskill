import { ButtonLink } from "@/components/ui/button";
import { contactEmail } from "@/config/site";
import type { GuideContent } from "@/content/guide";

/** Dua jalan keluar bila artikelnya tidak ada: bertanya ke orang, atau mengusulkan fitur. Dipakai juga di hasil pencarian kosong. */
export function GuideHelpLinks({ content, onNavigate }: { content: GuideContent; onNavigate?: () => void }) {
  const { page, featureRequest } = content;
  return (
    <div className="flex flex-none flex-wrap gap-3">
      <ButtonLink href={`mailto:${contactEmail}`}>{page.emailUs}</ButtonLink>
      <ButtonLink href={featureRequest.href} variant="outline" onClick={onNavigate}>
        {featureRequest.label}
      </ButtonLink>
    </div>
  );
}
