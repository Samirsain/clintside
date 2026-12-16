import { ContactLine, TextPage } from "@/components/editorial";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Privacy notice",
  "What this website collects (very little), what it does not, and how to contact us about your data.",
  "/privacy",
);

export default function Privacy() {
  return (
    <TextPage
      title="Privacy notice"
      lede="This website is built to collect as little as possible. Here is exactly what that means."
      notice={
        <>
          <strong>Draft, last updated 16 December 2026.</strong> This notice describes how the website is built today.
          It will be reviewed by a lawyer and completed with the operator’s details, the hosting provider and a
          grievance contact before the site launches.
        </>
      }
    >
      <h2>What this website does not collect</h2>
      <ul>
        <li>No accounts, sign-ups or profiles.</li>
        <li>No forms. There is nowhere on this site to type in personal information.</li>
        <li>No cookies, advertising pixels, analytics or session recording.</li>
        <li>No location, identity documents or payment details.</li>
      </ul>

      <h2>What may be recorded automatically</h2>
      <p>
        Like any website, this one runs on a server. The hosting provider may record technical information such as
        your IP address, browser type and the pages requested, for security and to keep the service running. The
        provider and how long those logs are kept will be named here before launch.
      </p>
      <p>
        Fonts and images are served from this website’s own address. Your browser does not contact Google Fonts,
        image libraries or social networks when you visit.
      </p>

      <h2>If you write to us</h2>
      <p>
        If you contact us by email, we use your address and message only to reply and to deal with your request, for
        example removing an image. We do not add you to a mailing list or share your message with anyone else unless
        the law requires it. Please do not send identity documents or other sensitive information.
      </p>

      <h2>Your rights</h2>
      <p>
        India’s Digital Personal Data Protection Act, 2023 and its Rules give individuals rights over their personal
        data, including access, correction, erasure and grievance redressal, as those provisions come into force. To
        exercise them, contact us using the details below.
      </p>
      <ContactLine />

      <h2>Children</h2>
      <p>This website is intended for adults aged 18 and over and does not knowingly collect data from children.</p>

      <h2>Changes</h2>
      <p>If this notice changes, the date at the top of the page will change with it.</p>
    </TextPage>
  );
}
