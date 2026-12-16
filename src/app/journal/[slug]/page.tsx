import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialImage } from "@/components/editorial";
import { articles, formatDate, getArticle } from "@/content/journal";
import { pageMeta, photo, site } from "@/lib/site";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const base = pageMeta(article.title, article.description, `/journal/${article.slug}`);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image, alt: photo(article.image).alt }],
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const image = photo(article.image);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author },
    image: new URL(article.image, site.url).toString(),
  };

  return (
    <article className="container page">
      <div className="article">
        <header className="article__header">
          <Link href="/journal" className="back-link">
            Journal
          </Link>
          <h1>{article.title}</h1>
          <p className="lede">{article.description}</p>
          <p className="meta">
            <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.author}
          </p>
        </header>
        <figure className="article__figure">
          <EditorialImage src={article.image} className="ratio-3-2" sizes="(min-width: 800px) 720px, 100vw" preload />
          <figcaption>
            {image.license.startsWith("CC BY") ? (
              <>
                Photo: {image.creator},{" "}
                <a href={image.landingPage} rel="noopener">
                  {image.source}
                </a>
                , <a href={image.licenseUrl}>{image.license}</a>. Cropped.
              </>
            ) : (
              <>
                Photo: {image.creator === "Not named by source" ? image.source : `${image.creator}, ${image.source}`}{" "}
                ({image.license}).
              </>
            )}
          </figcaption>
        </figure>
        <div className="prose">{article.body}</div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </article>
  );
}
