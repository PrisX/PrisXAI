import type { MetadataRoute } from "next";
import { COMMITMENTS } from "@/lib/commitments";
import { SITE_URL } from "@/lib/meta";
import { getAllNews } from "@/lib/news";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllNews();
  return [
    { url: `${SITE_URL}/`, lastModified: posts[0]?.date.slice(0, 10) },
    { url: `${SITE_URL}/news`, lastModified: posts[0]?.date.slice(0, 10) },
    ...posts.map((p) => ({ url: `${SITE_URL}/news/${p.slug}`, lastModified: p.date.slice(0, 10) })),
    ...COMMITMENTS.map((c) => ({ url: `${SITE_URL}/commitments/${c.slug}` })),
  ];
}
