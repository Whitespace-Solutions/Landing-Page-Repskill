import type { Metadata } from "next";
import { HomeSections } from "@/components/sections/home/home-sections";
import { BreadcrumbJsonLd } from "@/components/sections/id/id-sections";
import { siteConfig } from "@/config/site";
import { idHomePage as page } from "@/content/id/home";

export const metadata: Metadata = page.metadata;

export default function IdHomePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: siteConfig.name, href: "/" },
          { label: "Bahasa Indonesia", href: "/id/" },
        ]}
      />
      <HomeSections content={page.content} />
    </>
  );
}
