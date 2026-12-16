import { Home } from "@/components/publication";
export const metadata = {
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/", "hi-Latn": "/hinglish" },
  },
};
export default function Page() {
  return <Home locale="en" />;
}
