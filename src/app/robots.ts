import type { MetadataRoute } from "next";
import { allowIndexing, siteOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: allowIndexing ? undefined : "/" },
    sitemap: allowIndexing ? `${siteOrigin}/sitemap.xml` : undefined,
  };
}
