import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plate } from "@/components/Art";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMMITMENTS, findCommitment } from "@/lib/commitments";
import { pageMetadata } from "@/lib/meta";
import styles from "./commitment.module.css";

export function generateStaticParams() {
  return COMMITMENTS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/commitments/[slug]">): Promise<Metadata> {
  const c = findCommitment((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.summary, path: `/commitments/${c.slug}` });
}

export default async function CommitmentPage({ params }: PageProps<"/commitments/[slug]">) {
  const c = findCommitment((await params).slug);
  if (!c) notFound();
  const others = COMMITMENTS.filter((o) => o.slug !== c.slug);

  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.main}>
        <article className={styles.article}>
          <h1 className={styles.title}>
            <span className="hl-lead">{c.title}.</span> <span className="hl-rest">{c.summary}</span>
          </h1>
          <div className={styles.art} style={{ background: `var(--${c.tone})` }}>
            <span className={`${styles.paper} graph-paper`} />
            <Plate motif={c.motif} id="cm" className={styles.plate} />
            <Plate motif={c.motif} id="cmp" className={`${styles.plate} ${styles.platePaper}`} />
          </div>
          <div className={styles.body}>
            {c.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </article>

        <nav aria-labelledby="more-title" className={styles.more}>
          <h2 id="more-title" className={styles.moreTitle}>
            More commitments
          </h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/commitments/${o.slug}`}>
                  <span className={styles.moreName}>{o.title}</span>
                  <span className={styles.moreSummary}>{o.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
