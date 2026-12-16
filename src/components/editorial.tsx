import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { footerNav, photo, site } from "@/lib/site";

/** Licensed photo in a fixed-ratio frame (ratio set by className in CSS); alt text comes from the licence manifest. */
export function EditorialImage({
  src,
  sizes,
  className = "",
  position,
  preload = false,
}: {
  src: string;
  sizes: string;
  className?: string;
  position?: string;
  preload?: boolean;
}) {
  const p = photo(src);
  return (
    <div className={`frame ${className}`}>
      <Image
        src={p.localPath}
        alt={p.alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        style={{ objectFit: "cover", objectPosition: position }}
      />
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-link">
      {children}
      <span aria-hidden="true" className="text-link__arrow">
        →
      </span>
    </Link>
  );
}

/** Long-form page: one h1, optional lede and status notice, 720px reading column. */
export function TextPage({
  title,
  lede,
  notice,
  aside,
  children,
}: {
  title: string;
  lede?: string;
  notice?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="container page">
      <header className="page__header">
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
      </header>
      <div className={aside ? "page__body page__body--aside" : "page__body"}>
        <div className="prose">
          {notice && <p className="notice">{notice}</p>}
          {children}
        </div>
        {aside}
      </div>
    </article>
  );
}

/** Shows the contact address only once it is confirmed in site config; never a placeholder. */
export function ContactLine() {
  return site.contactEmail ? (
    <p>
      Email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
    </p>
  ) : (
    <p>
      A contact address will be published here once the operator’s details are confirmed. There is no contact form
      on this website by design.
    </p>
  );
}

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <p className="wordmark">ÉLAN.</p>
          <p className="site-footer__about">
            An informational website about thoughtful, non-sexual social connection between adults in India. No
            listings, bookings or payments.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="site-footer__nav">
            {footerNav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="site-footer__legal">
          © {year} {site.name}. Photographs are licensed stock and public-domain images;{" "}
          <Link href="/about#photographs">see credits</Link>.
        </p>
      </div>
    </footer>
  );
}
