import type { Metadata } from "next";
import { GuideHome } from "@/components/sections/guide/guide-parts";
import { englishGuide } from "@/content/guide";

export const metadata: Metadata = englishGuide.page.metadata;

// Judul (h1) dan pencarian ada di hero pada layout.
export default function GuidePage() {
  return <GuideHome content={englishGuide} />;
}
