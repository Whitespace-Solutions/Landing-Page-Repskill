import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { showSuccessStories } from "@/config/visibility";
import { idHref } from "@/content/id/routes";
import { allRoutes, translatedRoutes } from "@/content/navigation";
import { successStories } from "@/content/success-stories";

const absolute = (route: string) => new URL(route, siteConfig.url).toString();

/** Pasangan bahasa tiap halaman (`hreflang`): halaman Inggris dan terjemahannya menunjuk pasangan yang sama. */
const languages = new Map(
  translatedRoutes.flatMap((route) => {
    const pair = { en: absolute(route), id: absolute(idHref(route)), "x-default": absolute(route) };
    return [
      [pair.en, pair],
      [pair.id, pair],
    ] as const;
  }),
);

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const stories = showSuccessStories ? successStories.map((s) => `/success-stories/${s.slug}/`) : [];
  return [...allRoutes, ...stories].map(absolute).map((url) => {
    const pair = languages.get(url);
    return { url, ...(pair && { alternates: { languages: pair } }) };
  });
}
