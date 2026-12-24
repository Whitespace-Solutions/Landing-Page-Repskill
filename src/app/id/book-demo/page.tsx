import type { Metadata } from "next";
import { BookDemoPageView } from "@/components/sections/book-demo/book-demo-page";
import { idBookDemoPage } from "@/content/id/book-demo";

export const metadata: Metadata = idBookDemoPage.metadata;

export default function IdBookDemoPage() {
  return <BookDemoPageView page={idBookDemoPage} />;
}
