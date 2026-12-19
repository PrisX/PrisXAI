import Link from "next/link";
import { Hatch, Plate } from "@/components/Art";
import { BlindTests, Compare, SectionFollow } from "@/components/Evidence";
import { HowItWorks } from "@/components/HowItWorks";
import { Demo } from "@/components/Demo";
import { MatrixCanvas } from "@/components/MatrixCanvas";
import { Models } from "@/components/Models";
import { Pipeline } from "@/components/Pipeline";
import { Research } from "@/components/Research";
import { External, GITHUB, SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Words } from "@/components/Words";
import { COMMITMENTS } from "@/lib/commitments";
import { formatDate, getAllNews } from "@/lib/news";
import styles from "./page.module.css";
import site from "./site.module.css";

/** How the lab works. Each line describes a practice the journals actually follow. */
const PRINCIPLES = [
  {
    title: "People decide",
    body: "The people who use the work judge it first, in blind tests. Metrics come second and explain what they felt.",
  },
  {
    title: "Write it all down",
    body: "Every experiment gets a numbered journal entry: problem, hypothesis, method, data, conclusion, limits. Failures stay in.",
  },
  {
    title: "Test small, then scale",
    body: "Changes are tried on a small model first, against acceptance criteria written before the results come in.",
  },
  {
    title: "Respect the source",
    body: "Songs and charts belong to the people who made them. We hold no rights to them, and we don’t redistribute what we train on.",
  },
];

/** Spectrum order, red to violet, using the button hues: light is the only place they appear. */
const SPECTRUM = [8, 1, 7, 2, 3, 6, 4];

/** The lab's emblem as an engraving: a hatched prism splitting one beam into the button hues. */
function PrismPlate() {
  return (
    <svg
      viewBox="0 0 560 420"
      className={styles.prismSvg}
      role="img"
      aria-label="An engraved prism splits a single white beam into a spectrum of coloured rays."
    >
      <defs>
        <Hatch id="about-prism" />
      </defs>
      <line x1="0" y1="268" x2="219" y2="206" className={styles.beam} />
      <polygon points="280,90 170,300 390,300" fill="url(#about-prism-h)" />
      <polygon points="280,90 170,300 280,300" fill="url(#about-prism-d)" opacity="0.55" />
      <line x1="219" y1="206" x2="327" y2="180" className={styles.beamInner} />
      <polygon points="280,90 170,300 390,300" className={styles.prismEdge} />
      {SPECTRUM.map((b, i) => (
        <line key={b} x1="327" y1="180" x2="560" y2={128 + i * 30} className={styles.ray} style={{ stroke: `var(--ray-${b})` }} />
      ))}
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/** A section heading in the house style: a sans lead sentence, then a serif continuation. */
function Heading({ id, lead, rest }: { id: string; lead: string; rest?: string }) {
  return (
    <h2 id={id} className={styles.h2} data-reveal="words">
      <span className="hl-lead">
        <Words text={lead} />
      </span>
      {rest && (
        <span className="hl-rest">
          <Words text={rest} offset={lead.split(" ").length} />
        </span>
      )}
    </h2>
  );
}

export default function Home() {
  const latest = getAllNews().slice(0, 3);
  return (
    <>
      <SiteHeader />

      <main id="main">
        <section id="top" className={styles.hero} aria-labelledby="hero-title">
          <MatrixCanvas
            variant="hero"
            className={styles.heroCanvas}
            label="A maimai ring drawn in simai characters; coloured notes run out to the eight buttons and burst on hit. Illustrative."
          />
          <div className={styles.veil} aria-hidden="true" />
          <div className={styles.heroCopy}>
            <h1 id="hero-title" className={styles.heroTitle} data-reveal="words" style={{ ["--d" as string]: "300ms" }}>
              <span className="hl-lead">
                <Words text="Intelligence," />
              </span>{" "}
              <span className="hl-rest">
                <Words text="refracted." offset={1} />
              </span>
            </h1>
            <p className={styles.heroLede} data-reveal="blur" style={{ ["--d" as string]: "560ms" }}>
              PrisX AI is the research lab of PrisX. We build models for creative work, starting with rhythm games, and
              hold them to the judgment of the people who play them.
            </p>
            <div className={styles.actions} data-reveal="blur" style={{ ["--d" as string]: "700ms" }}>
              <a href="#research" className={`${site.pill} ${site.pillLight} ${site.pillLg}`}>
                Read the research
                <Arrow />
              </a>
              <a href="#about" className={`${site.pill} ${site.pillDark} ${site.pillLg}`}>
                About the lab
              </a>
            </div>
          </div>
          <p className={styles.heroMeta}>
            Research lab of PrisX <span>Taiwan, since 2026</span>
          </p>
        </section>

        <section id="latest" className={styles.section} aria-labelledby="latest-title">
          <article className={styles.feature} data-reveal="up">
            <div className={styles.featureArt} style={{ background: "var(--coral)" }} aria-hidden="true">
              <Plate motif="choreo" id="feat" className={styles.featurePlate} />
            </div>
            <div className={styles.featureText}>
              <h2 id="latest-title" className={styles.h2}>
                <span className="hl-lead">MPR 4.1 (Sonata 4.1 SFT) is live.</span>{" "}
                <span className="hl-rest">4-bar Slide-First (124M), 33-sensor physics, and the RLHF Arena.</span>
              </h2>
              <p className={styles.lede}>
                Aria 4.1 and Sonata 4.1 SFT (124M) replace earlier MPR 2.x models as the default on PrisX AI Platform
                alongside Sonata 4.1 Base — paired with the new RLHF Arena where players compare 4-bar clips or fix
                simai phrasing directly to earn credits.
              </p>
              <dl className={styles.featureStats}>
                <div>
                  <dt>HandSim 3.0 awkwardness (p50)</dt>
                  <dd>
                    <s>0.403</s> 0.290
                  </dd>
                </div>
                <div>
                  <dt>Worst 4-bar peak awkwardness</dt>
                  <dd>
                    <s>3.214</s> 1.197
                  </dd>
                </div>
                <div>
                  <dt>Strict slide defects (SFT vs Base)</dt>
                  <dd>
                    <s>10.78</s> 5.05
                  </dd>
                </div>
              </dl>
              <p className={styles.featureNote}>
                Struck through: official human GT on the 16-song Modern DX Eval v2.1 suite (awkwardness &amp; peak) and
                Sonata 4.1 Base (strict slide defects). 0/16 infeasible charts, 0/16 overloads; sealed 207-song test set
                remains untouched.
              </p>
              <div className={styles.featureActions}>
                <Link href="/news/sonata-4-1" className={`${site.pill} ${site.pillLight}`}>
                  Read the release post
                  <Arrow />
                </Link>
                <a href="https://platform.prisx.tech/rlhf" className={`${site.pill} ${site.pillDark}`}>
                  Open RLHF Arena
                </a>
                <a href="https://platform.prisx.tech" className={`${site.pill} ${site.pillDark}`}>
                  Try on Platform
                </a>
              </div>
            </div>
          </article>
        </section>

        <section id="demo" className={styles.section} aria-labelledby="demo-title">
          <div className={styles.head}>
            <Heading id="demo-title" lead="See it play." rest="Two charts written by MPR 2.0." />
          </div>
          <Demo />
        </section>

        <section id="about" className={styles.section} aria-labelledby="about-title">
          <div className={styles.head}>
            <Heading id="about-title" lead="Who we are." rest="And how we work." />
            <p className={styles.lede} data-reveal="blur" style={{ ["--d" as string]: "200ms" }}>
              PrisX AI was founded in Taiwan in 2026. We study how machines can understand creative work the way the
              people who love it do. We started with the craft we know best: charting for rhythm games.
            </p>
          </div>
          <div className={styles.about}>
            <div className={styles.prismFig} data-reveal="clip">
              <div className={styles.prismBlock} aria-hidden="true" />
              <div className={`${styles.prismPlate} graph-paper`}>
                <PrismPlate />
              </div>
            </div>
            <ul className={styles.principles} data-reveal="stagger">
              {PRINCIPLES.map((p, i) => (
                <li key={p.title} className={styles.principle} style={{ ["--i" as string]: i }}>
                  <h3 className={styles.principleTitle}>{p.title}</h3>
                  <p className={styles.principleBody}>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" className={styles.section} aria-labelledby="work-title">
          <div className={styles.head}>
            <Heading id="work-title" lead="Our first model." rest="Maiperatorinator." />
            <p className={styles.lede} data-reveal="blur" style={{ ["--d" as string]: "200ms" }}>
              It listens to a song and writes a maimai DX chart for it, note by note, placed for two hands. Three models
              share the work: Aria hears the rhythm, Cadence places every note, and Sonata learned to do both.
            </p>
          </div>
          <Pipeline />
        </section>

        <section id="how" className={styles.section} aria-labelledby="how-title">
          <div className={styles.head}>
            <Heading id="how-title" lead="Rhythm first." rest="Then hands." />
            <p className={styles.lede} data-reveal="blur" style={{ ["--d" as string]: "200ms" }}>
              Maiperatorinator works the way a charter does: first when notes happen, then what each note is, where it
              goes, and which hand plays it. Scroll to write the sheet.
            </p>
          </div>
          <HowItWorks />
        </section>

        <section id="evidence" className={styles.section} aria-labelledby="evidence-title">
          <div className={styles.head}>
            <Heading id="evidence-title" lead="Players decide." rest="Metrics explain." />
            <p className={styles.lede} data-reveal="blur" style={{ ["--d" as string]: "200ms" }}>
              We play what the model writes and measure it against official charts. Both go in the journal, including
              the results that went against us.
            </p>
          </div>

          <div id="compare" className={styles.split}>
            <div className={styles.splitText} data-reveal="up">
              <h3 className={styles.h3}>MPR 2.2 against MPR 2.0 and 1.5</h3>
              <p>
                The same 94 development charts and zero reranking. MPR 2.2 sweeps all five style families (0.54), cuts
                high-difficulty hand teleports by 78%, and closes the constant gap across every level bin — while
                overall onset F1 remains statistically tied with MPR 2.0.
              </p>
            </div>
            <Compare />
          </div>

          <div className={styles.split}>
            <div className={styles.splitText} data-reveal="up">
              <h3 className={styles.h3}>Blind tests</h3>
              <p>
                Labels hidden, same songs; the preferred version is solid. Twice the player couldn’t tell them apart.
              </p>
            </div>
            <BlindTests />
          </div>

          <div className={styles.split}>
            <div className={styles.splitText} data-reveal="up">
              <h3 className={styles.h3}>Does it follow the song?</h3>
              <p>
                Density follows the song as closely as a second official chart does. Fast notes trail; slides and breaks
                sit at chance.
              </p>
            </div>
            <SectionFollow />
          </div>
        </section>

        <section id="status" className={styles.section} aria-labelledby="status-title">
          <div className={styles.head}>
            <Heading id="status-title" lead="Where it stands." rest="MPR 4.1 live, earlier generations retired." />
            <p className={styles.lede} data-reveal="blur" style={{ ["--d" as string]: "200ms" }}>
              Trained on maimai charts only. Codebase Apache-2.0; weights hosted on Platform.
            </p>
          </div>
          <Models />
        </section>

        <section id="research" className={styles.section} aria-labelledby="research-title">
          <div className={styles.head}>
            <Heading id="research-title" lead="Read the research." rest="Failures included." />
            <p className={styles.lede} data-reveal="blur" style={{ ["--d" as string]: "200ms" }}>
              We keep a numbered journal: problem, hypothesis, method, data, conclusion, limits. Failed experiments stay
              in. The journals are in Traditional Chinese and not public yet; these are the entries that changed the
              model, in English.
            </p>
          </div>
          <Research />
        </section>

        <section id="news" className={styles.section} aria-labelledby="news-title">
          <div className={styles.head}>
            <Heading id="news-title" lead="Latest news." rest="From the lab." />
            <Link href="/news" className={`${site.pill} ${site.pillDark} ${styles.headLink}`}>
              All news
              <Arrow />
            </Link>
          </div>
          <ul className={styles.news} data-reveal="stagger">
            {latest.map((p, i) => (
              <li key={p.slug} style={{ ["--i" as string]: i }}>
                <Link href={`/news/${p.slug}`} className={styles.newsCard}>
                  <span className={styles.newsArt} style={{ background: `var(--${p.tone})` }}>
                    <Plate motif={p.motif} id={`hn${i}`} className={styles.newsPlate} />
                  </span>
                  <span className={styles.commitTitle}>{p.title}</span>
                  <span className={styles.commitSummary}>{p.summary}</span>
                  <span className={styles.newsMeta}>
                    <span>{p.category}</span>
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="people" className={styles.section} aria-labelledby="people-title">
          <div className={styles.head}>
            <Heading id="people-title" lead="Who’s behind it." rest="And the rest of PrisX." />
          </div>
          <div className={styles.people} data-reveal="stagger">
            <article className={styles.person} style={{ ["--i" as string]: 0 }}>
              <div className={`${styles.personArt} graph-paper`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, one pre-sized image */}
                <img className={styles.portrait} src="/people/owen.webp" width={480} height={480} alt="Owen Liu’s avatar" />
              </div>
              <div className={styles.personText}>
                <h3 className={styles.personName}>Owen Liu</h3>
                <p className={styles.personRole}>Founder and research lead</p>
                <p className={styles.personBody}>
                  Owen leads the work end to end, from data and training to evaluation. He writes the journal and runs
                  the play-tests.
                </p>
                <dl className={styles.personRows}>
                  <div>
                    <dt>Founded</dt>
                    <dd>PrisX AI, 2026</dd>
                  </div>
                  <div>
                    <dt>Based in</dt>
                    <dd>Taiwan</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className={styles.person} style={{ ["--i" as string]: 1 }}>
              <div className={`${styles.personArt} graph-paper`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, one pre-sized image */}
                <img className={styles.portrait} src="/people/thearcfox.webp" width={256} height={256} alt="TheArcFox’s avatar" />
              </div>
              <div className={styles.personText}>
                <h3 className={styles.personName}>TheArcFox</h3>
                <p className={styles.personRole}>Member</p>
                <p className={styles.personBody}>
                  A student at National Taiwan University of Science and Technology. TheArcFox gave us advice and
                  feedback before joining the team.
                </p>
                <dl className={styles.personRows}>
                  <div>
                    <dt>Also known as</dt>
                    <dd>NCT</dd>
                  </div>
                  <div>
                    <dt>Joined</dt>
                    <dd>November 2026</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className={styles.person} style={{ ["--i" as string]: 2 }}>
              <div className={`${styles.personArt} graph-paper`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, one pre-sized image */}
                <img className={styles.portrait} src="/people/sql1024.webp" width={480} height={480} alt="SQL1024’s avatar" />
              </div>
              <div className={styles.personText}>
                <h3 className={styles.personName}>SQL1024</h3>
                <p className={styles.personRole}>Member</p>
                <p className={styles.personBody}>
                  A student who has worked on many reinforcement learning projects hopes to contribute to the team.
                </p>
                <dl className={styles.personRows}>
                  <div>
                    <dt>Main field</dt>
                    <dd>RL</dd>
                  </div>
                  <div>
                    <dt>Joined</dt>
                    <dd>December 2026</dd>
                  </div>
                </dl>
              </div>
            </article>
            <article className={styles.person} style={{ ["--i" as string]: 3 }}>
              <div className={styles.personArt} style={{ background: "var(--lilac)" }}>
                <Plate motif="dialogue" id="pxe" className={styles.personPlate} />
              </div>
              <div className={styles.personText}>
                <h3 className={styles.personName}>PrismatiXEngine</h3>
                <p className={styles.personRole}>Also from PrisX</p>
                <p className={styles.personBody}>A visual-novel engine we want to be the most capable there is.</p>
                <a href={GITHUB} className={`${site.pill} ${site.pillDark}`} target="_blank" rel="noreferrer">
                  PrisX on GitHub
                  <External />
                </a>
              </div>
            </article>
          </div>
          <div id="join" className={`${styles.join} graph-paper`} data-reveal="up">
            <h3 className={styles.joinTitle}>
              <span className="hl-lead">Join us.</span> <span className="hl-rest">If you have the skills and the drive.</span>
            </h3>
            <div className={styles.joinBody}>
              <p>
                Machine learning, audio, data, tooling or charting: if you care about the work, tell us what you’ve
                built and what you’d like to work on.
              </p>
              <dl className={styles.personRows}>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:hi@owen0924.com">hi@owen0924.com</a>
                  </dd>
                </div>
                <div>
                  <dt>Discord</dt>
                  <dd>owenliu0924</dd>
                </div>
              </dl>
              <a href="mailto:hi@owen0924.com" className={`${site.pill} ${site.pillLight}`}>
                Get in touch
                <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section id="commitments" className={styles.section} aria-labelledby="commitments-title">
          <div className={styles.head}>
            <Heading id="commitments-title" lead="Our commitments." rest="What we will and won’t do." />
          </div>
          <ul className={styles.commits} data-reveal="stagger">
            {COMMITMENTS.map((c, i) => (
              <li key={c.slug} style={{ ["--i" as string]: i }}>
                <Link href={`/commitments/${c.slug}`} className={styles.commit}>
                  <span className={styles.commitArt} style={{ background: `var(--${c.tone})` }}>
                    <span className={`${styles.commitPaper} graph-paper`} />
                    <Plate motif={c.motif} id={`c${i}`} className={styles.commitPlate} />
                    <Plate motif={c.motif} id={`c${i}p`} className={`${styles.commitPlate} ${styles.commitPlatePaper}`} />
                  </span>
                  <span className={styles.commitTitle}>{c.title}</span>
                  <span className={styles.commitSummary}>{c.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
