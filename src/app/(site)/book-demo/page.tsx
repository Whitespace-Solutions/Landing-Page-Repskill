import type { Metadata } from "next";
import { BookDemoPageView } from "@/components/sections/book-demo/book-demo-page";
import { bookDemoPage } from "@/content/book-demo";

export const metadata: Metadata = bookDemoPage.metadata;

export default function BookDemoPage() {
  return <BookDemoPageView page={bookDemoPage} />;
}
