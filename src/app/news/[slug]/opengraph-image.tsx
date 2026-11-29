import { notFound } from "next/navigation";
import { formatDate, getAllNews, getNews } from "@/lib/news";
import { cardImage, OG_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "A news post from PrisX AI";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllNews().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getNews((await params).slug);
  if (!post) notFound();
  return cardImage({
    title: post.title,
    summary: post.summary,
    meta: `${post.category} · ${formatDate(post.date)}`,
    motif: post.motif,
    tone: post.tone,
  });
}
