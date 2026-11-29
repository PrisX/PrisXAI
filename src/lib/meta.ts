import type { Metadata } from "next";

export const SITE_URL = "https://prisx.tech";
export const SITE_NAME = "PrisX AI";
export const SITE_TITLE = "PrisX AI · Intelligence, refracted.";
export const SITE_DESCRIPTION =
  "PrisX AI is the research lab of PrisX. We build models for creative work, starting with rhythm games, and hold them to the judgment of the people who play them.";

/**
 * Title, description, canonical URL and Open Graph fields for one page. Next replaces a parent's
 * `openGraph` object wholesale, so every page repeats the site name and locale through here. The
 * image comes from the nearest `opengraph-image.tsx`.
 */
export function pageMetadata({
  title,
  description,
  path,
  published,
}: {
  title: string;
  description: string;
  path: string;
  /** Publication date (YYYY-MM-DD…) for articles. */
  published?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      ...(published ? { type: "article", publishedTime: published.slice(0, 10) } : { type: "website" }),
    },
  };
}
