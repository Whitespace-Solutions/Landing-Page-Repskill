import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideOverview } from "@/components/sections/guide/guide-parts";
import { idGuide } from "@/content/id/guide";

// Semua halaman dibuat saat build dari src/content/id/guide.ts
export const dynamicParams = false;

const getGuide = (id: string) => idGuide.guides.find((g) => g.id === id);

export function generateStaticParams() {
  return idGuide.guides.map((g) => ({ guide: g.id }));
}

export async function generateMetadata({ params }: PageProps<"/id/guide/[guide]">): Promise<Metadata> {
  const guide = getGuide((await params).guide);
  if (!guide) return {};
  return { title: guide.label, description: guide.description };
}

export default async function IdGuideOverviewPage({ params }: PageProps<"/id/guide/[guide]">) {
  const guide = getGuide((await params).guide);
  if (!guide) notFound();
  return <GuideOverview content={idGuide} guide={guide} />;
}
