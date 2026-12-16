import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container page">
      <header className="page__header">
        <h1>This page isn’t here.</h1>
        <p className="lede">The address may have changed, or the page may never have existed.</p>
      </header>
      <Link href="/" className="button">
        Return to the home page
      </Link>
    </div>
  );
}
