import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { showSuccessStories } from "@/config/visibility";
import { allRoutes } from "@/content/navigation";
import { successStories } from "@/content/success-stories";

const absolute = (route: string) => new URL(route, siteConfig.url).toString();

/** Home satu-satunya halaman yang ada dalam dua bahasa; pasangan ini jadi `hreflang` di sitemap. */
const homeLanguages = { en: absolute("/"), id: absolute("/id/") };

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const stories = showSuccessStories ? successStories.map((s) => `/success-stories/${s.slug}/`) : [];
  return [...allRoutes, ...stories].map(absolute).map((url) => ({
    url,
    ...(Object.values(homeLanguages).includes(url) && { alternates: { languages: homeLanguages } }),
  }));
}
