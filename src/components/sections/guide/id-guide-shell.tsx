"use client";

import { idGuide } from "@/content/id/guide";
import { GuideShell } from "./guide-shell";

export function IdGuideShell({ children }: { children: React.ReactNode }) {
  return <GuideShell content={idGuide}>{children}</GuideShell>;
}
