import type { MetadataRoute } from "next";
import { destinations } from "@/lib/destinations";
import { locales, localizedPath } from "@/lib/locale";
import { alternateLanguages, siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return ["", "destinations", "map", "cuisine", "planner", ...destinations.map(({ slug }) => `destinations/${slug}`)]
    .flatMap((section) => locales.map((locale) => ({
      url: `${siteOrigin}${localizedPath(locale, section)}`,
      alternates: { languages: alternateLanguages(section) },
    })));
}
