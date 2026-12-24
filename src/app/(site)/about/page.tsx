import type { Metadata } from "next";
import { AboutPageView } from "@/components/sections/about/about-sections";
import { aboutPage } from "@/content/about";

export const metadata: Metadata = aboutPage.metadata;

export default function AboutPage() {
  return <AboutPageView page={aboutPage} />;
}
