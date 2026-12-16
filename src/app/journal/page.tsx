import Link from "next/link";
import { EditorialImage } from "@/components/editorial";
import { articles, formatDate } from "@/content/journal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Journal",
  "Original essays on respectful conversation, personal boundaries, digital privacy and social confidence.",
  "/journal",
);

export default function Journal() {
  return (
    <div className="container page">
      <header className="page__header">
        <h1>Journal</h1>
        <p className="lede">Practical essays on conversation, boundaries, privacy and good company.</p>
      </header>
      <ul className="journal-list">
        {articles.map((a) => (
          <li key={a.slug} className="card">
            <EditorialImage
              src={a.image}
              className="ratio-3-2"
              sizes="(min-width: 1280px) 500px, (min-width: 768px) 40vw, 100vw"
            />
            <div>
              <h2>
                <Link href={`/journal/${a.slug}`}>{a.title}</Link>
              </h2>
              <p className="meta">
                <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.author}
              </p>
              <p>{a.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
