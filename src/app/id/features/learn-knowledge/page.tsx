import type { Metadata } from "next";
import { FeaturePageView } from "@/components/sections/features/feature-page";
import { idLearnPage } from "@/content/id/features";

export const metadata: Metadata = idLearnPage.metadata;

export default function IdLearnPage() {
  return <FeaturePageView page={idLearnPage} />;
}
