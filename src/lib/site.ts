export const site = {
  name: "NOIR",
  url: process.env.SITE_URL ?? "http://localhost:3000",
  indexable: process.env.SITE_INDEXABLE === "true",
  support: process.env.NOIR_SUPPORT_EMAIL ?? "",
  operator: process.env.NOIR_OPERATOR ?? "",
};

export type Locale = "en" | "hi";
export const href = (slug: string, locale: Locale) =>
  (locale === "hi" ? "/hinglish" : "") +
  (slug ? "/" + slug : locale === "hi" ? "" : "/");
