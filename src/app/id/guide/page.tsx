import type { Metadata } from "next";
import { GuideHome } from "@/components/sections/guide/guide-parts";
import { idGuide } from "@/content/id/guide";

export const metadata: Metadata = idGuide.page.metadata;

// Judul (h1) dan pencarian ada di hero pada layout.
export default function IdGuidePage() {
  return <GuideHome content={idGuide} />;
}
