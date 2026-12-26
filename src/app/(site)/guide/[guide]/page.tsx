import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideOverview } from "@/components/sections/guide/guide-parts";
import { englishGuide } from "@/content/guide";

// Semua halaman dibuat saat build dari src/content/guide.ts
export const dynamicParams = false;

const getGuide = (id: string) => englishGuide.guides.find((g) => g.id === id);

export function generateStaticParams() {
  return englishGuide.guides.map((g) => ({ guide: g.id }));
}

export async function generateMetadata({ params }: PageProps<"/guide/[guide]">): Promise<Metadata> {
  const guide = getGuide((await params).guide);
  if (!guide) return {};
  return { title: guide.label, description: guide.description };
}

export default async function GuideOverviewPage({ params }: PageProps<"/guide/[guide]">) {
  const guide = getGuide((await params).guide);
  if (!guide) notFound();
  return <GuideOverview content={englishGuide} guide={guide} />;
}
