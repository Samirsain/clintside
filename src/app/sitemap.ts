import type { MetadataRoute } from "next";
import { articles } from "@/content/journal";
import { site } from "@/lib/site";

const pages = ["/", "/our-approach", "/about", "/journal", "/safety", "/privacy", "/terms", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: new URL(path, site.url).toString() })),
    ...articles.map((a) => ({ url: new URL(`/journal/${a.slug}`, site.url).toString(), lastModified: a.date })),
  ];
}
