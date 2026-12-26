import type { Metadata } from "next";
import { FeaturePageView } from "@/components/sections/features/feature-page";
import { idPracticePage } from "@/content/id/features";

export const metadata: Metadata = idPracticePage.metadata;

export default function IdPracticePage() {
  return <FeaturePageView page={idPracticePage} />;
}
