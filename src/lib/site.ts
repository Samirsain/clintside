import type { Metadata } from "next";
import images from "@/content/image-sources.json";

/**
 * Business details live here and nowhere else. Publish only confirmed facts:
 * empty strings render an honest "not yet published" note instead of a placeholder.
 */
export const site = {
  name: "ÉLAN",
  title: "ÉLAN — Thoughtful Social Connection in India",
  description:
    "Explore a thoughtful, non-sexual approach to social connection, shared interests, respect and personal boundaries.",
  url: process.env.SITE_URL ?? "http://localhost:3000",
  // Search engines stay out until legal review is complete and SITE_INDEXABLE=true is set in production.
  indexable: process.env.SITE_INDEXABLE === "true",
  contactEmail: "",
  operator: "",
};

export const mainNav = [
  { href: "/our-approach", label: "Our approach" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/safety", label: "Safety & privacy" },
];

export const footerNav = [
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/safety", label: "Safety" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", title, description, url: path },
  };
}

export type Photo = (typeof images)[number];

/** Look up a licensed photo by its public path; fails the build if the manifest has no record. */
export function photo(localPath: string): Photo {
  const found = images.find((i) => i.localPath === localPath);
  if (!found) throw new Error(`No licence record for ${localPath} in image-sources.json`);
  return found;
}

export const photos: Photo[] = images;
