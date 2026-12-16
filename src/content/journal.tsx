import type { ReactNode } from "react";

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO yyyy-mm-dd
  author: string;
  image: string; // path in image-sources.json
  body: ReactNode;
};

// ponytail: articles as typed TSX instead of MDX; move to MDX when non-developers edit content.
export const articles: Article[] = [
  {
    slug: "respectful-conversation",
    title: "Notes on respectful conversation",
    description:
      "Small habits that make talking with someone new easier and kinder: listening fully, asking open questions and knowing when to stop.",
    date: "2026-12-16",
    author: "ÉLAN Editorial",
    image: "/images/journal/respectful-conversation.webp",
    body: (
      <>
        <p>
          Most of us were never taught how to talk with someone we do not yet know well. We learn by copying
          relatives at weddings and colleagues at lunch, and we pick up their habits along with their phrases:
          the rapid-fire questions, the stories told to top the last one, the polite nodding while we wait for
          our turn. None of it is malicious. Much of it can be done better.
        </p>
        <h2>Listen to the end of the sentence</h2>
        <p>
          The simplest courtesy is to let someone finish. It sounds obvious, yet most interruptions are not
          rude in intent; they come from enthusiasm or from rehearsing a reply. Try holding your response
          until the other person has clearly stopped, then pause for a breath. The pause tells them they were
          heard, and it often brings out the second, more interesting half of what they meant to say.
        </p>
        <h2>Ask questions that leave room</h2>
        <p>
          “Was the trip good?” invites a one-word answer. “What surprised you about it?” invites a story.
          Open questions give the other person control over how much they share, which is exactly what makes
          them comfortable. Follow-up questions are even better than new ones: they show you were listening
          rather than working through a list.
        </p>
        <h2>Know which questions to leave alone</h2>
        <p>
          Some questions are so common in Indian small talk that we forget how personal they are: how much
          someone earns, when they plan to marry, why they have no children, what their family name says
          about their community. Unless the other person raises these subjects themselves, leave them alone.
          The same goes for weight, health and religion. Curiosity is welcome; inspection is not.
        </p>
        <h2>Share, but don’t compete</h2>
        <p>
          A good conversation moves back and forth. Offer something of your own, a view or a small
          experience, so the other person is not carrying the whole exchange. Resist the urge to match every
          story with a bigger one. If someone tells you about a difficult week, “that sounds exhausting” is
          usually a better reply than an account of your own worse week.
        </p>
        <h2>Notice discomfort and change course</h2>
        <p>
          Short answers, a glance at the phone, a change of subject: these are signals, not puzzles to solve.
          When you notice them, move to easier ground without comment. You never need to make someone explain
          why a topic does not suit them.
        </p>
        <h2>End well</h2>
        <p>
          Ending a conversation is part of it. “I have enjoyed this, and I need to head off now” is complete
          and kind. A clear ending is far more respectful than letting a conversation trail away because
          neither person felt able to close it.
        </p>
      </>
    ),
  },
  {
    slug: "personal-boundaries",
    title: "Personal boundaries, explained plainly",
    description:
      "What a boundary is, how to state one without a long explanation, and how to respond well when someone else sets one.",
    date: "2026-12-16",
    author: "ÉLAN Editorial",
    image: "/images/journal/personal-boundaries.webp",
    body: (
      <>
        <p>
          “Boundaries” has become one of those words that is used so often it can start to sound like
          jargon. The idea underneath it is simple and old: each of us decides what we are comfortable taking
          part in, and other people respect that decision.
        </p>
        <h2>A boundary is about you, not a rule for others</h2>
        <p>
          A boundary describes your own participation. “I don’t discuss my family’s finances.” “I leave
          gatherings by nine.” “I would rather we met somewhere public.” You are not controlling anyone else;
          you are telling them where you stand so they can choose how to respond.
        </p>
        <h2>Say it early and say it simply</h2>
        <p>
          Boundaries are easiest to state before a situation becomes uncomfortable. Mentioning at the start
          that you need to leave by eight is far easier than trying to excuse yourself at ten past. Keep the
          wording short. A boundary does not need a justification, and long explanations invite negotiation.
        </p>
        <ul>
          <li>“I’d rather not talk about that, but I’d love to hear about your work.”</li>
          <li>“A handshake is fine for me.”</li>
          <li>“I’m going to head home now. Thank you for this.”</li>
        </ul>
        <h2>When someone sets one with you</h2>
        <p>
          The best response to a boundary is to accept it the first time, without visible disappointment and
          without asking why. Do not test it later or return to it as a joke. If you are unsure what someone
          is comfortable with, ask, and treat “no”, “not now” or silence as an answer rather than an opening.
        </p>
        <h2>Consent can change</h2>
        <p>
          Agreeing to something once is not agreeing to it forever. Someone who was happy to walk somewhere
          an hour ago may want to stop now, and that is their right. Good company makes it easy for either
          person to change their mind at any moment, without a scene and without having to explain.
        </p>
        <h2>Physical space is a boundary too</h2>
        <p>
          Comfort with touch varies a great deal between people, families and regions. A folded-hands
          namaste or a handshake is a safe default in most social settings. Hugs, a hand on the arm or
          sitting very close should follow the other person’s lead, not anticipate it.
        </p>
        <p>
          None of this makes social life colder. Clear limits are what allow people to relax, because neither
          person has to guess.
        </p>
      </>
    ),
  },
  {
    slug: "digital-privacy",
    title: "Keeping your private life private online",
    description:
      "Practical, low-effort steps for sharing less by default: phone numbers, photos, location and the messages people send you.",
    date: "2026-12-16",
    author: "ÉLAN Editorial",
    image: "/images/journal/digital-privacy.webp",
    body: (
      <>
        <p>
          Meeting new people today almost always involves a phone. That brings convenience and a quiet,
          gradual loss of privacy. Small habits can keep most of your personal life in your own hands.
        </p>
        <h2>Share less by default</h2>
        <p>
          Your phone number is often the key to everything else: messaging apps, payment apps and account
          recovery. Think carefully before giving it to someone you have only just met. In your messaging
          apps, check who can see your profile photo, “last seen” time and status, and consider limiting
          them to saved contacts.
        </p>
        <h2>Photos say more than you think</h2>
        <p>
          A photograph can reveal your neighbourhood, your workplace or your daily routine through a window
          view, a uniform or a familiar landmark. Many phone cameras also store the exact location in the
          file. Check your camera settings and turn off location tagging if you do not need it, and look at
          the background of a picture before you share it.
        </p>
        <h2>Ask before you post someone else</h2>
        <p>
          A photo with a friend at a gallery or a café may feel harmless, but it places them somewhere at a
          particular time, with you. Ask before posting or forwarding any image of another person, and
          respect a “no” without argument. The same applies to screenshots of private messages.
        </p>
        <h2>Keep your address and routine to yourself</h2>
        <p>
          When you are getting to know someone, there is no need to share your home address, your exact
          workplace or the times you are usually alone. Meeting in a public place, and telling a friend where
          you will be, are sensible habits rather than signs of distrust.
        </p>
        <h2>Never share a one-time password</h2>
        <p>
          No genuine person or organisation needs your OTP, UPI PIN or banking password. If someone asks for
          one, however friendly or urgent they sound, stop the conversation. In India you can report cyber
          fraud on the national helpline 1930 or at cybercrime.gov.in.
        </p>
        <h2>Block and report freely</h2>
        <p>
          You do not owe anyone continued access to you. If a conversation becomes uncomfortable, use the
          block and report tools that every major platform provides. Doing so is ordinary self-care, not an
          overreaction.
        </p>
      </>
    ),
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
