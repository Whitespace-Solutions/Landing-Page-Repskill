import type { Metadata } from "next";
import { EnterprisePageView } from "@/components/sections/enterprise/enterprise-sections";
import { idEnterprisePage } from "@/content/id/enterprise";

export const metadata: Metadata = idEnterprisePage.metadata;

export default function IdEnterprisePage() {
  return <EnterprisePageView page={idEnterprisePage} />;
}
