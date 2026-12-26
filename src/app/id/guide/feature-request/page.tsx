import type { Metadata } from "next";
import { FeatureRequestView } from "@/components/sections/guide/guide-parts";
import { idGuide } from "@/content/id/guide";

export const metadata: Metadata = {
  title: idGuide.featureRequest.title,
  description: idGuide.featureRequest.lead,
};

export default function IdFeatureRequestPage() {
  return <FeatureRequestView content={idGuide} />;
}
