import type { Metadata } from "next";
import Link from "next/link";
import { EditorialImage, TextLink } from "@/components/editorial";
import { articles, formatDate } from "@/content/journal";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const stories = [
  {
    image: "/images/editorial/coffee-table.webp",
    title: "Conversation & coffee",
    text: "An hour at a café table with nowhere else to be. The simplest setting for good company, and the one most of us have least time for.",
    href: "/journal/respectful-conversation",
    large: true,
  },
  {
    image: "/images/editorial/art-gallery.webp",
    title: "Art & culture",
    text: "Exhibitions, concerts and talks give a conversation somewhere to begin, and something to return to.",
  },
  {
    image: "/images/editorial/city-walk.webp",
    title: "Everyday social confidence",
    text: "Small, regular outings make unfamiliar places feel familiar, and meeting new people feel ordinary.",
  },
];

const faqs = [
  {
    q: "What does social companionship mean here?",
    a: "Spending time with other adults in ordinary social settings, such as a conversation over coffee, a gallery visit or a walk, because the company itself is worthwhile. It is platonic, takes place in public and is on equal terms.",
  },
  {
    q: "What is outside the scope?",
    a: "Anything sexual, any suggestion that money buys intimacy or affection, and anyone under 18. This website does not list people, arrange introductions, take bookings or accept payments.",
  },
  {
    q: "How are photographs used?",
    a: "The photographs on this site are licensed stock and public-domain images, credited on our About page. They show places, objects and members of the public at a distance; they do not show ÉLAN members, staff or clients. We never publish a person’s photograph without their written permission.",
  },
  {
    q: "How do I report inappropriate content?",
    a: "Use the details on our Contact page and include the address of the page and a short description of the problem. Content that breaks the standards on our Safety page is removed.",
  },
];

export default function Home() {
  const latest = articles.slice(0, 3);

  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="grid-12">
          <div className="hero__text">
            <p className="eyebrow">A more human experience</p>
            <h1 id="hero-title">Good company. Better moments.</h1>
            <p>
              Explore a thoughtful approach to social connection, built around mutual respect, clear boundaries and
              shared interests.
            </p>
            <Link href="/our-approach" className="button">
              Discover our approach
            </Link>
          </div>
          <EditorialImage
            src="/images/editorial/hero-cafe.webp"
            className="hero__media"
            sizes="(min-width: 1280px) 720px, (min-width: 1024px) 56vw, 100vw"
            position="50% 60%"
            preload
          />
        </div>
      </section>

      <div className="container">
        <section className="principles" aria-label="Our principles">
          <ul>
            <li>Respect</li>
            <li>Privacy</li>
            <li>Authenticity</li>
          </ul>
        </section>
      </div>

      <section className="section container" aria-labelledby="intro-title">
        <div className="grid-12">
          <div className="split__text">
            <h2 id="intro-title">Connection, without the noise.</h2>
            <p>
              ÉLAN is about ordinary adult company: a conversation over coffee, an afternoon at an exhibition, a walk
              through a part of the city you have not explored. It is not dating, it is not sexual in any form, and it
              is not a front for anything else.
            </p>
            <p>
              Good company depends on clear expectations. Everyone involved is an adult, meetings belong in public
              places, and anyone can decline or leave at any moment without having to explain why.
            </p>
            <TextLink href="/our-approach">Read about our approach</TextLink>
          </div>
          <EditorialImage
            src="/images/editorial/window-seat.webp"
            className="split__media ratio-4-5"
            sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </section>

      <section className="section container" aria-labelledby="interests-title">
        <div className="section__head">
          <h2 id="interests-title">Shared interests</h2>
          <p className="lede">Three ordinary settings where time with other people tends to feel worthwhile.</p>
        </div>
        <div className="stories">
          {stories.map((s) => (
            <figure key={s.title} className={s.large ? "story story--large" : "story"}>
              <EditorialImage
                src={s.image}
                className="ratio-4-3"
                sizes={
                  s.large
                    ? "(min-width: 1280px) 720px, (min-width: 1024px) 56vw, 100vw"
                    : "(min-width: 1280px) 400px, (min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw"
                }
              />
              <figcaption>
                <h3>{s.href ? <Link href={s.href}>{s.title}</Link> : s.title}</h3>
                <p>{s.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="safety-title">
        <div className="section container grid-12">
          <div className="band__intro">
            <h2 id="safety-title">Respect comes first.</h2>
            <p>
              These standards apply to everything ÉLAN publishes and to anyone who takes part in conversations about
              it. They are not a disclaimer; they are the point.
            </p>
            <TextLink href="/safety">Read our safety and privacy standards</TextLink>
          </div>
          <ul className="rules">
            <li>
              <strong>Adults only</strong>
              Everything described here is for people aged 18 and over.
            </li>
            <li>
              <strong>Consent, every time</strong>
              Anyone can say no, change their mind or leave, at any point, without giving a reason.
            </li>
            <li>
              <strong>No sexual arrangements</strong>
              ÉLAN does not offer, arrange or promote them, and content that does is removed.
            </li>
            <li>
              <strong>Clear reporting</strong>
              Inappropriate content on this site can be reported through our Contact page.
            </li>
            <li>
              <strong>No photo sharing without permission</strong>
              No one’s photograph is published or shared without their written consent.
            </li>
          </ul>
        </div>
      </section>

      <section className="section container" aria-labelledby="journal-title">
        <div className="section__head">
          <h2 id="journal-title">From the journal</h2>
          <p className="lede">Practical essays on conversation, boundaries and privacy.</p>
        </div>
        <ul className="cards">
          {latest.map((a) => (
            <li key={a.slug} className="card">
              <EditorialImage
                src={a.image}
                className="ratio-3-2"
                sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw"
              />
              <h3>
                <Link href={`/journal/${a.slug}`}>{a.title}</Link>
              </h3>
              <p className="meta">
                <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.author}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section container faq" aria-labelledby="faq-title">
        <div className="grid-12">
          <div className="faq__head">
            <h2 id="faq-title">Questions</h2>
          </div>
          <div className="faq__list">
            {faqs.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <div className="faq__answer">
                  <p>{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
