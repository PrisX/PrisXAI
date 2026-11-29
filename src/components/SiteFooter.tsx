import Link from "next/link";
import site from "@/app/site.module.css";
import { COMMITMENTS } from "@/lib/commitments";
import { Wordmark } from "./Wordmark";

export const GITHUB = "https://github.com/PrisX";

export function External() {
  return (
    <svg className={site.ext} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 11l6-6M6 5h5v5" />
    </svg>
  );
}

const COLUMNS: { head: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    head: "Lab",
    links: [
      { label: "About", href: "/#about" },
      { label: "People", href: "/#people" },
      { label: "Join us", href: "/#join" },
      { label: "Research", href: "/#research" },
      { label: "News", href: "/news" },
    ],
  },
  {
    head: "Maiperatorinator",
    links: [
      { label: "The models", href: "/#work" },
      { label: "How it works", href: "/#how" },
      { label: "Evidence", href: "/#evidence" },
      { label: "Where it stands", href: "/#status" },
    ],
  },
  {
    head: "Commitments",
    links: COMMITMENTS.map((c) => ({ label: c.title, href: `/commitments/${c.slug}` })),
  },
  {
    head: "PrisX",
    links: [
      { label: "PrismatiXEngine", href: GITHUB, external: true },
      { label: "GitHub", href: GITHUB, external: true },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className={site.footer}>
      <div className={site.footerInner}>
        <div className={site.footerTop}>
          <Link href="/#top" className={site.footerMark} aria-label="PrisX AI, home">
            <Wordmark cell={5} gap={1} />
          </Link>
          <nav aria-label="Footer" className={site.footerCols}>
            {COLUMNS.map((col) => (
              <div key={col.head}>
                <p className={site.footerHead}>{col.head}</p>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noreferrer">
                          {l.label}
                          <External />
                        </a>
                      ) : (
                        <Link href={l.href}>{l.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={site.footerBottom}>
          <p className={site.copy}>© 2026 PrisX</p>
          <p className={site.mission}>
            <strong>Our mission</strong>
            PrisX AI is a non-commercial research lab. We build models for creative work, starting with rhythm games,
            and hold them to the judgment of the people who play them.
          </p>
        </div>
      </div>
    </footer>
  );
}
