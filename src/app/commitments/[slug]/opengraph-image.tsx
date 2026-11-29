import { notFound } from "next/navigation";
import { COMMITMENTS, findCommitment } from "@/lib/commitments";
import { cardImage, OG_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "A commitment from PrisX AI";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return COMMITMENTS.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = findCommitment((await params).slug);
  if (!c) notFound();
  return cardImage({ title: `${c.title}.`, summary: c.summary, meta: "Our commitments", motif: c.motif, tone: c.tone });
}
