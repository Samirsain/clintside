import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticlePage, Home } from "@/components/publication";
import { pages, pick } from "@/content/noir";
import { href, type Locale } from "@/lib/site";

function resolve(path: string[]) {
  const locale: Locale = path[0] === "hinglish" ? "hi" : "en";
  const parts = locale === "hi" ? path.slice(1) : path;
  const slug = parts[0] ?? "";
  if (parts.length > 1 || (slug && !Object.hasOwn(pages, slug))) notFound();
  return { locale, slug };
}
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    { path: ["hinglish"] },
    ...Object.keys(pages).flatMap((slug) => [
      { path: [slug] },
      { path: ["hinglish", slug] },
    ]),
  ];
}
type Props = { params: Promise<{ path: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = resolve((await params).path);
  return {
    title: slug
      ? pick(pages[slug].title, locale)
      : "Adult companionship ki guide",
    description: slug
      ? pick(pages[slug].intro, locale)
      : "India mein adult companionship aur opportunities ki jaankari.",
    alternates: {
      canonical: href(slug, locale),
      languages: { "en-IN": href(slug, "en"), "hi-Latn": href(slug, "hi") },
    },
  };
}
export default async function Page({ params }: Props) {
  const { slug, locale } = resolve((await params).path);
  return slug ? (
    <ArticlePage slug={slug} locale={locale} />
  ) : (
    <Home locale={locale} />
  );
}
