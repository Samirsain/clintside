import { EditorialImage, TextPage } from "@/components/editorial";
import { pageMeta, photos, site } from "@/lib/site";

export const metadata = pageMeta(
  "About",
  "Why ÉLAN exists, what it is today, who runs it, and where the photographs on this site come from.",
  "/about",
);

export default function About() {
  return (
    <TextPage
      title="About ÉLAN"
      lede="An idea about adult friendship and good company, written down carefully before anything more is built."
      aside={
        <figure>
          <EditorialImage
            src="/images/editorial/about-still-life.webp"
            className="ratio-5-4"
            sizes="(min-width: 1024px) 400px, 100vw"
          />
        </figure>
      }
    >
      <h2>Why this exists</h2>
      <p>
        Making friends as an adult is harder than it should be. Work, moving cities and family responsibilities
        shrink the occasions where people meet, and many of the remaining options are built around dating or around
        screens. ÉLAN starts from a simpler idea: that time spent in good company, on clear and respectful terms, is
        worth making room for.
      </p>

      <h2>What exists today</h2>
      <p>
        This website and its journal. There are no member profiles, listings, bookings, payments or apps. ÉLAN is a
        working name and has not been registered as a trademark.
      </p>

      <h2>Who runs ÉLAN</h2>
      {site.operator ? (
        <p>{site.operator}</p>
      ) : (
        <p>
          The operator’s name and registered details will be published here once they are confirmed. We would rather
          leave this section short than fill it with anything that is not true.
        </p>
      )}

      <h2 id="photographs">About the photographs</h2>
      <p>
        Every photograph on this site is a licensed stock or public-domain image. They show places, objects and
        members of the public at a distance. None of them shows ÉLAN members, staff or clients, and none of the
        places shown is connected with ÉLAN.
      </p>
      <ul className="credits">
        {photos.map((p) => (
          <li key={p.id}>
            {p.section}: {p.creator === "Not named by source" ? "photographer not named" : p.creator},{" "}
            <a href={p.landingPage} rel="noopener">
              {p.source}
            </a>
            , <a href={p.licenseUrl}>{p.license}</a>
            {p.license.startsWith("CC BY") ? ". Cropped and resized." : "."}
          </li>
        ))}
      </ul>
    </TextPage>
  );
}
