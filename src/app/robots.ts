import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Robots rules are a crawl hint, not access control. Staging stays disallowed until SITE_INDEXABLE=true.
export default function robots(): MetadataRoute.Robots {
  return site.indexable
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: `${site.url}/sitemap.xml`,
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
