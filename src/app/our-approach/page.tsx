import { EditorialImage, TextLink, TextPage } from "@/components/editorial";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Our approach",
  "What ÉLAN means by social companionship, what it does not, and the boundaries that hold it together.",
  "/our-approach",
);

export default function OurApproach() {
  return (
    <TextPage
      title="Our approach"
      lede="What we mean by social companionship, what we do not, and the boundaries that hold it together."
    >
      <h2>Company, plainly defined</h2>
      <p>
        By social companionship we mean time spent with another adult in ordinary social settings: a conversation
        over coffee, an exhibition, a talk, a concert or a walk through the city. The point is the company itself and
        whatever interest you share. Nothing more is implied or expected.
      </p>
      <p>
        Many adults in Indian cities have moved for work, seen their circle of friends scatter, or simply find their
        evenings narrowing to a screen. Wanting more good company is ordinary. Finding it calmly, on clear terms, is
        what this project is about.
      </p>

      <h2>What it is not</h2>
      <ul>
        <li>It is not dating or matchmaking.</li>
        <li>It is not sexual or romantic in any form, and it is not a way to buy intimacy or affection.</li>
        <li>It is not therapy, counselling or professional advice.</li>
        <li>It is not for anyone under 18.</li>
      </ul>
      <p>
        We say this directly because the word “companionship” is sometimes used as a cover for other things. It is not
        a cover here, and content that suggests otherwise is removed.
      </p>

      <h2>Three principles</h2>
      <h3>Respect</h3>
      <p>
        For people’s time, choices and limits. A “no” is a complete answer and never needs a reason. Either person
        can end a conversation or an outing at any point.
      </p>
      <h3>Privacy</h3>
      <p>
        Share little and collect little. This website has no accounts, forms, cookies or tracking. Personal details,
        photographs and conversations belong to the people they concern.
      </p>
      <h3>Authenticity</h3>
      <p>
        No invented profiles, reviews, numbers or claims. Where we do not yet know something, such as the details of
        a future service, we say so instead of filling the gap.
      </p>

      <figure>
        <EditorialImage
          src="/images/editorial/city-walk.webp"
          className="ratio-3-2"
          sizes="(min-width: 800px) 720px, 100vw"
        />
        <figcaption>A seafront walkway in Bandra West, Mumbai. Public, open and easy to leave.</figcaption>
      </figure>

      <h2>Why public places</h2>
      <p>
        Cafés, galleries, parks and public talks are good settings for company. Other people are around, there is
        something to look at or talk about, and anyone can leave whenever they wish. We think social time between
        adults who are getting to know each other belongs in places like these.
      </p>

      <h2>Where things stand</h2>
      <p>
        At present ÉLAN is an informational website and a journal. It does not list people, arrange introductions,
        take bookings or accept payments. Any service added in future would follow a legal review, a published
        moderation process and confirmed details of who runs it.
      </p>
      <TextLink href="/safety">Read our safety standards</TextLink>
    </TextPage>
  );
}
