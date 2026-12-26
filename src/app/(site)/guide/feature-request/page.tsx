import type { Metadata } from "next";
import { FeatureRequestView } from "@/components/sections/guide/guide-parts";
import { englishGuide } from "@/content/guide";

export const metadata: Metadata = {
  title: englishGuide.featureRequest.title,
  description: englishGuide.featureRequest.lead,
};

export default function FeatureRequestPage() {
  return <FeatureRequestView content={englishGuide} />;
}
