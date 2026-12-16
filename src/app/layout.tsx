import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NOIR | Adult companionship in India",
    template: "%s | NOIR",
  },
  description:
    "Adult companionship, opportunity information and personal boundaries in India. Read in English or Hinglish.",
  robots: { index: site.indexable, follow: site.indexable },
};
export const viewport: Viewport = { themeColor: "#171717" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
