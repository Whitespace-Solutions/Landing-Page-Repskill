import type { Metadata } from "next";
import { EnterprisePageView } from "@/components/sections/enterprise/enterprise-sections";
import { enterprisePage } from "@/content/enterprise";

export const metadata: Metadata = enterprisePage.metadata;

export default function EnterprisePage() {
  return <EnterprisePageView page={enterprisePage} />;
}
