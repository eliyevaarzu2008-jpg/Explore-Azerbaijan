import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const index = Boolean(siteOrigin) && process.env.VERCEL_ENV !== "preview";
  return {
    rules: { userAgent: "*", disallow: index ? undefined : "/" },
    sitemap: index ? `${siteOrigin}/sitemap.xml` : undefined,
  };
}
