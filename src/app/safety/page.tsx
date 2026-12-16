import Link from "next/link";
import { ContactLine, TextPage } from "@/components/editorial";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Safety and conduct",
  "ÉLAN’s standards on age, consent, sexual content, photographs and reporting, and what this website can and cannot promise.",
  "/safety",
);

export default function Safety() {
  return (
    <TextPage
      title="Safety and conduct"
      lede="The standards that apply to everything ÉLAN publishes, how to report a concern, and what we cannot promise."
    >
      <h2>Adults only</h2>
      <p>
        ÉLAN is for people aged 18 and over. Nothing on this website is intended for children, and any content that
        involves or targets minors is removed.
      </p>

      <h2>Consent is ongoing</h2>
      <p>
        Agreeing to a conversation or an outing is not agreeing to anything else. Anyone can say no, change their mind
        or leave at any point, without giving a reason. A “no” is final and should not be questioned, negotiated or
        revisited.
      </p>

      <h2>What is never acceptable</h2>
      <ul>
        <li>Offering, requesting or arranging anything sexual, whether paid or unpaid.</li>
        <li>Suggesting that money, gifts or favours buy intimacy or affection.</li>
        <li>Harassment, threats, pressure or repeated contact after someone has said no.</li>
        <li>Sharing anyone’s photograph, contact details or private messages without their permission.</li>
        <li>Pretending to be someone else, or to represent ÉLAN.</li>
      </ul>

      <h2>Photographs and likeness</h2>
      <p>
        We do not publish a person’s photograph without their written consent. The photographs on this website are
        licensed stock and public-domain images, credited on our{" "}
        <Link href="/about#photographs">About page</Link>. If you believe an image on this site shows you, or uses
        your work without permission, tell us and we will review it.
      </p>

      <h2>Reporting a concern</h2>
      <p>
        To report content on this website, tell us the address of the page and describe the problem briefly. Please do
        not send identity documents or other sensitive personal information.
      </p>
      <ContactLine />
      <p>
        <strong>If you are in danger, call 112</strong>, India’s emergency number. Online fraud can be reported on the
        national cyber crime helpline 1930 or at{" "}
        <a href="https://cybercrime.gov.in" rel="noopener">
          cybercrime.gov.in
        </a>
        .
      </p>

      <h2>What we cannot promise</h2>
      <p>
        ÉLAN does not carry out background checks or verify anyone’s identity, and no website can guarantee anyone’s
        safety. Use your own judgement: meet in public places, tell a friend where you will be, and leave whenever
        something does not feel right.
      </p>

      <h2>Privacy</h2>
      <p>
        This website has no accounts, forms, cookies or tracking. Our <Link href="/privacy">privacy notice</Link>{" "}
        explains exactly what is and is not collected.
      </p>
    </TextPage>
  );
}
