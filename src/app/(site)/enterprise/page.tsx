import type { Metadata } from "next";
import {
  EnterpriseBuild,
  EnterpriseOptions,
  EnterpriseProcess,
  EnterpriseSecurity,
  EnterpriseTalk,
} from "@/components/sections/enterprise/enterprise-sections";
import { Faq } from "@/components/sections/shared/faq";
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
      <EnterpriseTalk />
    </>
  );
}
