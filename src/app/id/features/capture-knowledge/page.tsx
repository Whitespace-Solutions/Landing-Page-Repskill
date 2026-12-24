import type { Metadata } from "next";
import { FeaturePageView } from "@/components/sections/features/feature-page";
import { idCapturePage } from "@/content/id/features";

export const metadata: Metadata = idCapturePage.metadata;

export default function IdCapturePage() {
  return <FeaturePageView page={idCapturePage} />;
}
