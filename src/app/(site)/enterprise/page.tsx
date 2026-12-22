import type { Metadata } from "next";
import {
  EnterpriseBuild,
  EnterpriseOptions,
  EnterpriseProcess,
  EnterpriseSecurity,
} from "@/components/sections/enterprise/enterprise-sections";
import { Faq } from "@/components/sections/shared/faq";
import { FinalCta } from "@/components/sections/shared/final-cta";
import { PageHero } from "@/components/sections/shared/page-hero";
import { enterprisePage } from "@/content/enterprise";

export const metadata: Metadata = enterprisePage.metadata;

export default function EnterprisePage() {
  return (
    <>
      <PageHero {...enterprisePage.hero} centerOnMobile />
      <EnterpriseOptions />
      <EnterpriseBuild />
      <EnterpriseProcess />
      <EnterpriseSecurity />
      <Faq {...enterprisePage.faq} />
      <FinalCta {...enterprisePage.cta} />
    </>
  );
}
