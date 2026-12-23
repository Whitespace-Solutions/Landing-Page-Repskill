import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { showSuccessStories } from "@/config/visibility";
import { allRoutes } from "@/content/navigation";
import { successStories } from "@/content/success-stories";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const stories = showSuccessStories ? successStories.map((s) => `/success-stories/${s.slug}/`) : [];
  return [...allRoutes, ...stories].map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
  }));
}
