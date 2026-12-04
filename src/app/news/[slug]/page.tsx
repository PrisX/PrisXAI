import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import site from "@/app/site.module.css";
import { Plate } from "@/components/Art";
import { Inline } from "@/components/Inline";
import { NewsFigure } from "@/components/NewsFigures";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/meta";
import { formatDate, getAllNews, getNews } from "@/lib/news";
import styles from "../news.module.css";

export function generateStaticParams() {
  return getAllNews().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const post = getNews((await params).slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.summary, path: `/news/${post.slug}`, published: post.date });
}

export default async function NewsPost({ params }: PageProps<"/news/[slug]">) {
  const post = getNews((await params).slug);
  if (!post) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main" className={styles.main}>
        <article className={styles.article}>
          <p className={styles.meta}>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.category}</span>
          </p>
          <h1 className={styles.articleTitle}>{post.title}</h1>
          <p className={styles.lead}>{post.summary}</p>
          <div className={styles.art} style={{ background: `var(--${post.tone})` }}>
            <span className={`${styles.paper} graph-paper`} />
            <Plate motif={post.motif} id="na" className={styles.plate} />
            <Plate motif={post.motif} id="nap" className={`${styles.plate} ${styles.platePaper}`} />
          </div>
          <div className={styles.body}>
            {post.body.map((b, i) =>
              b.kind === "figure" ? (
                <div key={i} className={styles.figureWrap}>
                  <NewsFigure id={b.id} />
                </div>
              ) : b.kind === "ul" ? (
                <ul key={i}>
                  {b.items.map((item) => (
                    <li key={item}>
                      <Inline text={item} />
                    </li>
                  ))}
                </ul>
              ) : b.kind === "h2" ? (
                <h2 key={i}>
                  <Inline text={b.text} />
                </h2>
              ) : (
                <p key={i}>
                  <Inline text={b.text} />
                </p>
              ),
            )}
          </div>
          <Link href="/news" className={`${site.pill} ${site.pillDark} ${styles.back}`}>
            All news
          </Link>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
