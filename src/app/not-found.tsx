import Link from "next/link";
import { Frame } from "@/components/publication";
export default function NotFound() {
  return (
    <Frame slug="" locale="en">
      <article className="wrap reading">
        <h1>Page not found.</h1>
        <Link className="ruleLink" href="/">
          Return to NOIR <span>↗</span>
        </Link>
      </article>
    </Frame>
  );
}
