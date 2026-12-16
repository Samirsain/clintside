import { ContactLine, TextPage } from "@/components/editorial";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Contact",
  "How to contact ÉLAN about the website, image rights, safety reports and privacy requests.",
  "/contact",
);

export default function Contact() {
  return (
    <TextPage title="Contact" lede="For questions about this website. Not for arranging meetings or introductions.">
      <h2>Write to us about</h2>
      <ul>
        <li>General questions about the website or the journal.</li>
        <li>Image or copyright concerns, including a request to remove a photograph.</li>
        <li>Reports of inappropriate content on this site.</li>
        <li>Privacy requests about personal data you have sent us.</li>
      </ul>
      <p>
        Messages asking to arrange meetings, introductions or companionship will not be answered. This website does
        not provide those.
      </p>

      <h2>How to reach us</h2>
      <ContactLine />

      <h2>In an emergency</h2>
      <p>
        If you or someone else is in danger, call <strong>112</strong>. Do not wait for a reply from a website.
      </p>
    </TextPage>
  );
}
