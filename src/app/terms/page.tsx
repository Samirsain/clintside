import Link from "next/link";
import { TextPage } from "@/components/editorial";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Website terms",
  "The terms for using the ÉLAN website: what it is, acceptable use, content and images.",
  "/terms",
);

export default function Terms() {
  return (
    <TextPage
      title="Website terms"
      lede="Short terms for a short website. They cover reading this site, not any service."
      notice={
        <>
          <strong>Draft, last updated 16 December 2026.</strong> These terms have not yet been reviewed by a lawyer.
          The operator’s details, governing law and liability terms will be added after that review and before launch.
        </>
      }
    >
      <h2>What this website is</h2>
      <p>
        An informational website and journal about thoughtful, non-sexual social connection between adults. It does
        not list individuals, arrange introductions, sell services or accept payments. Nothing on it is an offer to
        provide a service.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Do not use this website, or the ÉLAN name, to advertise, request or arrange sexual services.</li>
        <li>Do not claim to represent ÉLAN or to be connected with it.</li>
        <li>Do not attempt to disrupt the website or access parts of it that are not public.</li>
      </ul>

      <h2>Journal articles</h2>
      <p>
        Articles are general information written for adults. They are not legal, medical, psychological or safety
        advice. If you need advice about your own situation, speak to a qualified professional.
      </p>

      <h2>Text and photographs</h2>
      <p>
        The text on this website belongs to ÉLAN unless stated otherwise. The photographs belong to their creators and
        are used under the licences listed on our <Link href="/about#photographs">About page</Link>. If you reuse a
        photograph, follow its licence rather than these terms.
      </p>

      <h2>Links to other websites</h2>
      <p>
        Where we link to other websites, such as official helplines, we do so for convenience. We are not responsible
        for their content.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent using the details on our <Link href="/contact">Contact page</Link>.
      </p>
    </TextPage>
  );
}
