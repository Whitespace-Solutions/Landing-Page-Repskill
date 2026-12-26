"use client";

import { englishGuide } from "@/content/guide";
import { GuideShell } from "./guide-shell";

export function EnglishGuideShell({ children }: { children: React.ReactNode }) {
  return <GuideShell content={englishGuide}>{children}</GuideShell>;
}
