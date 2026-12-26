import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticleView } from "@/components/sections/guide/guide-parts";
import { articleDescription, englishGuide } from "@/content/guide";

// Semua artikel dibuat saat build dari src/content/guide.ts
export const dynamicParams = false;

const { entries } = englishGuide;
const getEntry = (guide: string, slug: string) =>
  entries.find((e) => e.guide.id === guide && e.article.slug === slug);

export function generateStaticParams() {
  return entries.map((e) => ({ guide: e.guide.id, slug: e.article.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guide/[guide]/[slug]">): Promise<Metadata> {
  const { guide, slug } = await params;
  const entry = getEntry(guide, slug);
  if (!entry) return {};
  return {
    title: `${entry.article.title} — ${entry.guide.label}`,
    description: articleDescription(entry.article),
  };
}

export default async function GuideArticlePage({ params }: PageProps<"/guide/[guide]/[slug]">) {
  const { guide, slug } = await params;
  const entry = getEntry(guide, slug);
  if (!entry) notFound();

  const index = entries.indexOf(entry);
  return (
    <GuideArticleView
      content={englishGuide}
      entry={entry}
      prev={entries[index - 1]}
      next={entries[index + 1]}
    />
  );
}
