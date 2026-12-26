import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticleView } from "@/components/sections/guide/guide-parts";
import { articleDescription } from "@/content/guide";
import { idGuide } from "@/content/id/guide";

// Semua artikel dibuat saat build dari src/content/id/guide.ts
export const dynamicParams = false;

const { entries } = idGuide;
const getEntry = (guide: string, slug: string) =>
  entries.find((e) => e.guide.id === guide && e.article.slug === slug);

export function generateStaticParams() {
  return entries.map((e) => ({ guide: e.guide.id, slug: e.article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/id/guide/[guide]/[slug]">): Promise<Metadata> {
  const { guide, slug } = await params;
  const entry = getEntry(guide, slug);
  if (!entry) return {};
  return {
    title: `${entry.article.title} — ${entry.guide.label}`,
    description: articleDescription(entry.article),
  };
}

export default async function IdGuideArticlePage({ params }: PageProps<"/id/guide/[guide]/[slug]">) {
  const { guide, slug } = await params;
  const entry = getEntry(guide, slug);
  if (!entry) notFound();

  const index = entries.indexOf(entry);
  return (
    <GuideArticleView content={idGuide} entry={entry} prev={entries[index - 1]} next={entries[index + 1]} />
  );
}
