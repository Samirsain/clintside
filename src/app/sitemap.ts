import { pages } from "@/content/noir";
import { site, href } from "@/lib/site";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...Object.keys(pages)].flatMap((slug) =>
    (["en", "hi"] as const).map((locale) => ({
      url: new URL(href(slug, locale), site.url).href,
    })),
  );
}
