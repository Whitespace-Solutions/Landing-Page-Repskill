import { IdGuideShell } from "@/components/sections/guide/id-guide-shell";

export default function IdGuideLayout({ children }: LayoutProps<"/id/guide">) {
  return <IdGuideShell>{children}</IdGuideShell>;
}
