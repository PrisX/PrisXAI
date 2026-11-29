import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { Plate } from "@/components/Art";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { formatDate, getAllNews } from "@/lib/news";
import styles from "./news.module.css";

export const metadata: Metadata = pageMetadata({
  title: "News",
  description: "Updates from PrisX AI: research results, model releases and lab news.",
  path: "/news",
});

export default function NewsIndex() {
  const posts = getAllNews();
  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.main}>
        <h1 className={styles.title}>
          <span className="hl-lead">News.</span> <span className="hl-rest">What we’ve been working on.</span>
        </h1>
        <ul className={styles.list}>
          {posts.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/news/${p.slug}`} className={styles.row}>
                <time className={styles.date} dateTime={p.date}>
                  {formatDate(p.date)}
                </time>
                <span className={styles.category}>{p.category}</span>
                <span className={styles.rowText}>
                  <span className={styles.rowTitle}>{p.title}</span>
                  <span className={styles.rowSummary}>{p.summary}</span>
                </span>
                <span className={styles.thumb} style={{ background: `var(--${p.tone})` }}>
                  <Plate motif={p.motif} id={`n${i}`} className={styles.thumbPlate} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
