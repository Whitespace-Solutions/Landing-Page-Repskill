import type { Metadata } from "next";
import { AboutPageView } from "@/components/sections/about/about-sections";
import { idAboutPage } from "@/content/id/about";

export const metadata: Metadata = idAboutPage.metadata;

export default function IdAboutPage() {
  return <AboutPageView page={idAboutPage} />;
}
