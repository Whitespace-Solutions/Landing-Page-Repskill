import { EnglishGuideShell } from "@/components/sections/guide/english-guide-shell";

export default function GuideLayout({ children }: LayoutProps<"/guide">) {
  return <EnglishGuideShell>{children}</EnglishGuideShell>;
}
