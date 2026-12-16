import { WhatsApp } from "./whatsapp";
import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { href, site, type Locale } from "@/lib/site";
import { faq, pages, pick } from "@/content/noir";

export function Frame({
  locale,
  slug,
  children,
}: {
  locale: Locale;
  slug: string;
  children: ReactNode;
}) {
  const hi = locale === "hi";
  const nav = [
    ["opportunities", "Opportunities"],
    ["companionship-information", hi ? "Guide" : "The guide"],
    ["safety-and-consent", hi ? "Suraksha" : "Safety"],
  ];
  const navLinks = (
    <>
      {nav.map(([key, name]) => (
        <Link
          key={key}
          aria-current={slug === key ? "page" : undefined}
          href={href(key, locale)}
        >
          {name}
        </Link>
      ))}
    </>
  );
  return (
    <div lang={hi ? "hi-Latn" : "en-IN"}>
      <a className="skip" href="#main">
        {hi ? "Content par jaayein" : "Skip to content"}
      </a>
      <header className="mast">
        <div className="wrap bar">
          <Link className="logo" aria-label="NOIR home" href={href("", locale)}>
            NOIR
          </Link>
          <nav className="fullNav" aria-label="Main">
            {navLinks}
          </nav>
          <Link
            className="lang"
            href={href(slug, hi ? "en" : "hi")}
            hrefLang={hi ? "en-IN" : "hi-Latn"}
          >
            {hi ? "English" : "Hinglish"}
          </Link>
          <details className="mobileNav" key={locale + slug}>
            <summary>
              Menu
              <span className="menuIcon" aria-hidden="true" />
            </summary>
            <nav aria-label="Main">
              {navLinks}
              <Link href={href("contact", locale)}>
                {hi ? "Sampark" : "Contact"}
              </Link>
            </nav>
          </details>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer>
        <div className="wrap foot">
          <Link className="logo" href={href("", locale)}>
            NOIR
          </Link>
          <nav aria-label="Footer">
            {[
              "about",
              "contact",
              "complaints",
              "privacy",
              "terms",
              "accessibility",
              "faq",
            ].map((key) => (
              <Link key={key} href={href(key, locale)}>
                {pick(pages[key].title, locale)}
              </Link>
            ))}
          </nav>
          <small>
            {hi
              ? "India · Sirf adults ke liye (18+)"
              : "India · For adults aged 18+"}
          </small>
        </div>
      </footer>
      <WhatsApp
        key={locale + slug}
        locale={locale}
        number={process.env.NOIR_WHATSAPP_NUMBER?.trim() || "00000000"}
      />
    </div>
  );
}

function Questions({ locale }: { locale: Locale }) {
  return (
    <div className="questions">
      {faq.map(([q, a]) => (
        <details key={q[0]}>
          <summary>{pick(q, locale)}</summary>
          <p>{pick(a, locale)}</p>
        </details>
      ))}
    </div>
  );
}

export function Home({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <Frame locale={locale} slug="">
      <div className="cover">
        <section className="coverGrid">
          <div className="coverText">
            <p className="kicker">
              {hi ? "INDIA / SIRF ADULTS 18+" : "INDIA / ADULTS 18+"}
            </p>
            <h1>
              Adult <em>companionship.</em>
            </h1>
            <p>
              {hi
                ? "Role kya hai, enquiry kaise bhejein, aur apni boundaries kaise tay karein. Sab ek jagah."
                : "A guide to opportunity enquiries, personal boundaries and the terms to understand before you apply."}
            </p>
            <Link className="button light" href={href("opportunities", locale)}>
              {hi ? "Opportunities dekhein" : "Explore opportunities"}{" "}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <figure className="heroPhoto coverPair">
            <Image
              src="/images/noir-studio.webp"
              alt={
                hi
                  ? "Studio mein back portrait"
                  : "Back portrait in a studio mirror"
              }
              width={720}
              height={720}
              preload
              sizes="(max-width:760px) 50vw, 26vw"
            />
            <Image
              src="/images/noir-lace.webp"
              alt={
                hi
                  ? "Chashme aur kaali lace mein portrait"
                  : "Smiling portrait with glasses and black lace"
              }
              width={736}
              height={1308}
              preload
              sizes="(max-width:760px) 50vw, 26vw"
            />
          </figure>
        </section>
      </div>
      <section className="wrap spread">
        <div className="spreadPhoto">
          <Image
            src="/images/noir-triptych.webp"
            width={736}
            height={967}
            sizes="(max-width: 760px) 100vw, 42vw"
            alt={
              hi
                ? "Teen frames mein fashion portrait"
                : "Three-frame editorial portrait on a green bench"
            }
          />
        </div>
        <div className="guide">
          <p className="kicker">
            {hi ? "COMPANIONSHIP GUIDE" : "THE COMPANIONSHIP GUIDE"}
          </p>
          <h2>{hi ? "Apni sharton par." : "On your own terms."}</h2>
          <p>
            {hi
              ? "Pehli conversation se pehle sochiye: aap kis cheez ke liye comfortable hain? Privacy, consent aur expectations par seedhi baat."
              : "What are you comfortable sharing? Start with a conversation about expectations, consent and the details you’d like to keep private."}
          </p>
          <Link
            className="ruleLink"
            href={href("companionship-information", locale)}
          >
            {hi ? "Guide padhein" : "Read the guide"} <span>↗</span>
          </Link>
          <Link className="ruleLink" href={href("how-it-works", locale)}>
            {hi ? "Enquiry ka process" : "How an enquiry works"} <span>↗</span>
          </Link>
          <Link className="ruleLink" href={href("eligibility", locale)}>
            {hi ? "Eligibility dekhein" : "Check eligibility"} <span>↗</span>
          </Link>
        </div>
      </section>
      <section className="wrap india">
        <p className="kicker">
          {hi ? "INDIA KE LIYE GUIDES" : "GUIDES FOR INDIA"}
        </p>
        <h2>
          {hi ? "Ad dekhne ke baad kya karein?" : "Found a listing. What next?"}
        </h2>
        <div className="guideCards">
          {[
            "job-listing-guide",
            "job-number-guide",
            "companionship-service-terms",
          ].map((key) => (
            <Link href={href(key, locale)} key={key}>
              <h3>{pick(pages[key].title, locale)}</h3>
              <span>{hi ? "Guide padhein" : "Read guide"} ↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="faqs">
        <div className="wrap faqGrid">
          <h2>{hi ? "Aapke sawaal" : "Common questions"}</h2>
          <Questions locale={locale} />
        </div>
      </section>
      {process.env.NODE_ENV === "development" && (
        <section className="wrap demos">
          <h2>Design preview</h2>
          <p>
            <b>Fictional sample review · English</b>
            <br />
            “I found the privacy information before I had to share any details.”
          </p>
          <p>
            <b>Kalpanik sample review · Hinglish</b>
            <br />
            “Form bharne se pehle enquiry ka process samajh aa gaya.”
          </p>
        </section>
      )}
    </Frame>
  );
}

export function ArticlePage({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const hi = locale === "hi";
  const page = pages[slug];
  return (
    <Frame locale={locale} slug={slug}>
      <article className="wrap reading">
        <Link href={href("", locale)} className="back">
          ← NOIR
        </Link>
        <h1>{pick(page.title, locale)}</h1>
        <p className="lead">{pick(page.intro, locale)}</p>
        {slug === "opportunities" && (
          <section className="notice">
            <h2>{hi ? "Abhi khuli vacancies" : "Current openings"}</h2>
            <p>
              {hi
                ? "Abhi koi opening publish nahi hui hai."
                : "There are no published openings at present."}
            </p>
          </section>
        )}
        {page.sections.map(([heading, body]) => (
          <section key={heading[0]}>
            <h2>{pick(heading, locale)}</h2>
            <p>{pick(body, locale)}</p>
          </section>
        ))}
        {slug === "about" && (
          <div className="photoEssay">
            {[
              [
                "noir-window",
                "Portrait beside a tall window",
                "Khidki ke paas portrait",
              ],
              [
                "noir-mirror",
                "Seated mirror portrait",
                "Mirror ke saamne baitha portrait",
              ],
              [
                "noir-kitchen",
                "Portrait in a warmly lit kitchen",
                "Kitchen ki roshni mein portrait",
              ],
              [
                "noir-seated",
                "Seated profile in daylight",
                "Din ki roshni mein side portrait",
              ],
            ].map(([file, en, roman]) => (
              <Image
                key={file}
                src={"/images/" + file + ".webp"}
                alt={hi ? roman : en}
                width={480}
                height={600}
                sizes="(max-width: 760px) 44vw, 355px"
              />
            ))}
          </div>
        )}
        {slug === "job-listing-guide" && (
          <p className="sources">
            <a href="https://www.ncs.gov.in/">National Career Service</a>
          </p>
        )}
        {slug === "job-number-guide" && (
          <p className="sources">
            <a href="https://www.cybercrime.gov.in/">
              National Cyber Crime Reporting Portal
            </a>{" "}
            ·{" "}
            <a href="https://www.ncs.gov.in/">
              {hi ? "NCS ki fraud advisory" : "NCS fraud advisory"}
            </a>
          </p>
        )}
        {slug === "faq" && <Questions locale={locale} />}
        {slug === "apply" && (
          <p className="notice">
            {hi
              ? "Filhaal opportunity enquiries band hain."
              : "Opportunity enquiries are currently closed."}
          </p>
        )}
        {["about", "privacy", "contact", "complaints"].includes(slug) && (
          <section>
            <h2>{hi ? "Operator aur sampark" : "Operator and contact"}</h2>
            {site.operator && <p>{site.operator}</p>}
            {site.support ? (
              <a href={`mailto:${site.support}`}>{site.support}</a>
            ) : (
              <p>
                {hi
                  ? "Operator ne abhi support contact publish nahi kiya hai."
                  : "The operator has yet to publish a support contact."}
              </p>
            )}
          </section>
        )}
        <nav className="related" aria-label="Related pages">
          {(slug === "opportunities"
            ? ["job-listing-guide", "job-number-guide", "eligibility", "apply"]
            : slug === "companionship-information"
              ? ["companionship-service-terms", "safety-and-consent"]
              : slug === "contact"
                ? ["job-number-guide", "complaints"]
                : slug === "privacy"
                  ? ["contact", "complaints"]
                  : slug === "safety-and-consent"
                    ? ["complaints", "privacy"]
                    : ["opportunities", "safety-and-consent"]
          ).map((key) => (
            <Link key={key} className="ruleLink" href={href(key, locale)}>
              {pick(pages[key].title, locale)} <span>↗</span>
            </Link>
          ))}
        </nav>
      </article>
    </Frame>
  );
}
