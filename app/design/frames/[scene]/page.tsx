import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { about } from '@/content/about';
import { achievements } from '@/content/achievements';
import { captions } from '@/content/captions';
import { schools } from '@/content/education';
import { roles } from '@/content/experience';
import { identity } from '@/content/identity';
import { featured, flagship, lab } from '@/content/projects';
import { scenes } from '@/content/scenes';
import { crossings, threadById, threads } from '@/content/skills';
import { BorderBand } from '@/src/components/BorderBand/BorderBand';
import { Caption } from '@/src/components/Caption';
import { Jharokha } from '@/src/components/Jharokha/Jharokha';
import { annapakshi } from '@/src/components/Motif/annapakshi.geometry';
import { GeometryMotif } from '@/src/components/Motif/GeometryMotif';
import { leaf, lotusBloom, lotusTop } from '@/src/components/Motif/lotus.geometry';
import { peacockKalamkari, peacockPaithani } from '@/src/components/Motif/peacock.geometry';
import { yazhi } from '@/src/components/Motif/yazhi.geometry';
import { PunchCard } from '@/src/components/PunchCard';
import { Rich, richToPlain } from '@/src/components/Rich';
import { TodoBlock } from '@/src/components/TodoMark';
import { showDesign } from '@/src/lib/design-gate';
import {
  Bandhani,
  Grain,
  Ikat,
  Jamdani,
  Jute,
  KanchiBody,
  Leheriya,
  Madras,
  Patola,
} from '../textures';
import styles from '../frames.module.css';

const FRAMES = [
  'loom',
  'hero',
  'about',
  'skills',
  'flagship',
  'work',
  'experience',
  'achievements',
  'education',
  'lab',
  'contact',
  'finale',
] as const;
type FrameId = (typeof FRAMES)[number];

export const dynamicParams = false;
export function generateStaticParams() {
  return FRAMES.map((scene) => ({ scene }));
}

export const metadata: Metadata = { title: 'Style frame', robots: { index: false, follow: false } };

function Chrome({ dark = true, active }: { dark?: boolean; active: number }) {
  return (
    <>
      <div className={`${styles.nav} ${dark ? styles.navDark : ''}`} aria-hidden="true">
        <GeometryMotif geometry={annapakshi} size={30} className={styles.navEmblem} />
        <span className={styles.navLinks}>
          <span>Work</span>
          <span>About</span>
          <span>Contact</span>
          <span className={styles.navResume}>Résumé</span>
          <span className={styles.navSkip}>Skip the cinema</span>
        </span>
      </div>
      <div className={styles.thread} aria-hidden="true">
        <span className={styles.threadFill} style={{ height: `${(active / 10) * 100}%` }} />
        {scenes.map((s, i) => (
          <span
            key={s.id}
            className={`${styles.knot} ${i <= active ? styles.knotDone : ''}`}
            style={{ top: `${(i / (scenes.length - 1)) * 100}%` }}
          />
        ))}
      </div>
    </>
  );
}

function Label({ n, beat }: { n: string; beat: string }) {
  return (
    <p className={styles.frameLabel}>
      Style frame · scene {n} · {beat}
    </p>
  );
}

function Frame({ id }: { id: FrameId }) {
  const cap = (k: string) => <Caption parts={captions[k] ?? []} />;
  switch (id) {
    case 'loom':
      return (
        <section className={`${styles.frame} ${styles.loom}`} data-tone="dark">
          <Chrome active={0} />
          <div className={styles.loomCard}>
            <PunchCard />
          </div>
          <svg
            className={styles.loomThreads}
            viewBox="0 0 1000 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                d={`M0 ${60 + i * 40} C 300 ${60 + i * 40}, 520 ${170 + i * 8}, 1000 ${176 + i * 7}`}
                fill="none"
                stroke="var(--zari-gold)"
                strokeWidth={i % 3 === 0 ? 2 : 1}
                vectorEffect="non-scaling-stroke"
                opacity={0.55 + (i % 4) * 0.12}
              />
            ))}
          </svg>
          <div className={styles.loomText}>
            <p className={styles.loomLine}>I weave with code.</p>
          </div>
          <div className={styles.capBox}>
            {cap('loom')}
            <Label n="0" beat="punch card unravels into thread, 60%" />
          </div>
        </section>
      );
    case 'hero':
      return (
        <section className={`${styles.frame} ${styles.hero}`} data-tone="dark">
          <KanchiBody />
          <Chrome active={1} />
          <GeometryMotif geometry={annapakshi} className={styles.heroButta} stroke={1.75} />
          <div className={styles.heroText}>
            <h1 className={styles.heroName}>{identity.name}</h1>
            <p className={styles.mono}>{identity.roleLine}</p>
            <p className={styles.heroId}>{identity.identityLine}</p>
            <p className={styles.btns}>
              <span className={styles.btn}>View work</span>
              <span className={styles.btnSecondary}>Résumé</span>
            </p>
          </div>
          <div className={styles.bottomBands}>
            <BorderBand variant="zari" height={24} />
            <BorderBand variant="motif" motif="annapakshi" height={64} />
            <BorderBand variant="temple" height={48} accent="zari-gold" line="silk-maroon" />
          </div>
          <div className={`${styles.capBox} ${styles.capAbove}`}>
            {cap('hero')}
            <Label n="1" beat="crane up reveals the border, 55%" />
          </div>
        </section>
      );
    case 'about':
      return (
        <section className={`${styles.frame} ${styles.about}`} data-tone="light">
          <Grain />
          <div className={styles.pashmina} />
          <Chrome dark={false} active={2} />
          <div className={styles.aboutGrid}>
            <div className={styles.aboutPortrait}>
              <GeometryMotif
                geometry={peacockKalamkari}
                className={styles.aboutPeacock}
                stroke={1.5}
              />
              <Jharokha ratio={4 / 5}>
                <div className={styles.placeholder}>
                  <TodoBlock id="PORTRAIT" />
                </div>
              </Jharokha>
              <GeometryMotif geometry={lotusBloom} className={styles.aboutLotus} stroke={1.5} />
              <GeometryMotif geometry={leaf} className={styles.aboutLeaf} stroke={1.5} />
            </div>
            <div className={styles.aboutCopy}>
              <h2 className={styles.h1}>About</h2>
              <p className={styles.lede}>{about.copy[0]?.split('. ').slice(0, 2).join('. ')}.</p>
              <ol className={styles.panels}>
                {about.panels.map((p, i) => (
                  <li key={p.id}>
                    <span className={styles.mono}>{String(i + 1).padStart(2, '0')}</span>
                    <strong>{p.place}</strong>
                    <span>{p.detail}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className={styles.capBox}>
            {cap('about')}
            <Label n="2" beat="rack focus: portrait sharpens in the arch" />
          </div>
        </section>
      );
    case 'skills': {
      const x = crossings.find((c) => c.a === 'ml' && c.b === 'systems') ?? crossings[0]!;
      const ai = threads.findIndex((t) => t.id === x.a);
      const bi = threads.findIndex((t) => t.id === x.b);
      return (
        <section className={`${styles.frame} ${styles.skills}`} data-tone="dark">
          <div className={styles.madras}>
            <Madras colors={threads.map((t) => t.color)} crossAt={210} />
          </div>
          <Chrome active={3} />
          <ul className={styles.warpLabels}>
            {threads.map((t) => (
              <li key={t.id}>{t.label}</li>
            ))}
          </ul>
          <span
            className={styles.glow}
            style={{ left: `${((ai + 0.5) / threads.length) * 100}%`, top: '62%' }}
          />
          <span
            className={styles.glow}
            style={{ left: `${((bi + 0.5) / threads.length) * 100}%`, top: '68%' }}
          />
          <div className={styles.skillsCard}>
            <h2 className={styles.h2}>Where the threads cross</h2>
            <p className={styles.mono}>
              {threadById(x.a).label} × {threadById(x.b).label}
            </p>
            <p>{x.proof.map((p) => p.label).join(', ')}</p>
          </div>
          <div className={styles.capBox}>
            {cap('skills')}
            <Label n="3" beat="weft crosses; a crossing glows on hover" />
          </div>
        </section>
      );
    }
    case 'flagship':
      return (
        <section className={`${styles.frame} ${styles.flagship}`} data-tone="dark">
          <Patola feather={2} />
          <Chrome active={4} />
          <article className={styles.flagCard}>
            <p className={styles.mono}>{flagship.tags}</p>
            <h2 className={styles.h1}>{flagship.title}</h2>
            <p className={styles.sub}>{flagship.subtitle}</p>
            <p className={styles.layers}>
              <span className={styles.chipGold}>Warp</span> {flagship.layers.warp}
              <br />
              <span className={styles.chipGold}>Weft</span> {flagship.layers.weft}
            </p>
            <dl className={styles.metrics}>
              {flagship.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{richToPlain(m.value)}</dd>
                </div>
              ))}
            </dl>
            <span className={styles.btn}>Read the case study</span>
          </article>
          <div className={styles.capBox}>
            {cap('flagship')}
            <Label n="4a" beat="warp and weft lock into register" />
          </div>
        </section>
      );
    case 'work': {
      const centre = featured[0]!;
      return (
        <section className={`${styles.frame} ${styles.work}`} data-tone="dark">
          <Chrome active={5} />
          <div className={styles.ikatRow}>
            {featured.map((p, i) => (
              <div
                key={p.slug}
                className={`${styles.ikatPanel} ${i === 0 ? styles.ikatActive : ''}`}
              >
                <Ikat
                  id={p.slug}
                  motif={p.motif}
                  a={p.colorway[0]}
                  b={p.colorway[1]}
                  feather={i === 0 ? 0 : 18}
                />
              </div>
            ))}
          </div>
          <article className={styles.workCard}>
            <Jharokha ratio={16 / 10}>
              <div className={styles.placeholderDark}>
                {centre.mediaTodo ? <TodoBlock id={centre.mediaTodo} /> : null}
              </div>
            </Jharokha>
            <p className={styles.mono}>{centre.tags}</p>
            <h2 className={styles.h2}>{centre.title}</h2>
            <dl className={styles.metrics}>
              {centre.metrics.slice(0, 2).map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{richToPlain(m.value)}</dd>
                </div>
              ))}
            </dl>
          </article>
          <div className={styles.capBox}>
            {cap('work')}
            <Label n="4b" beat="panel aligns at centre, card fades up" />
          </div>
        </section>
      );
    }
    case 'experience': {
      const r = roles[0]!;
      return (
        <section className={`${styles.frame} ${styles.experience}`} data-tone="light">
          <Leheriya />
          <Chrome dark={false} active={6} />
          <article className={styles.paperCard}>
            <p className={styles.mono}>{r.dates}</p>
            <h2 className={styles.h2}>
              {r.title} · {r.org}
            </h2>
            {r.notice ? (
              <p>
                <Rich text={r.notice} />
              </p>
            ) : null}
            <ul className={styles.bulletsMaanga}>
              {r.bullets.slice(0, 3).map((b) => (
                <li key={b}>
                  <Rich text={b} />
                </li>
              ))}
            </ul>
          </article>
          <div className={styles.capBox}>
            {cap('experience')}
            <Label n="5" beat="waves carry the timeline" />
          </div>
        </section>
      );
    }
    case 'achievements':
      return (
        <section className={`${styles.frame} ${styles.achievements}`} data-tone="dark">
          <Bandhani />
          <Chrome active={7} />
          <div className={styles.achGrid}>
            {achievements.slice(0, 3).map((a) => (
              <article key={a.id} className={styles.achCard}>
                {a.metric ? <p className={styles.metricBig}>{a.metric}</p> : null}
                <h2 className={styles.h3}>
                  <Rich text={a.title} />
                </h2>
                {a.detail ? (
                  <p>
                    <Rich text={a.detail} />
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          <div className={styles.capBox}>
            {cap('achievements')}
            <Label n="6" beat="knots untie; dye bleeds to ivory" />
          </div>
        </section>
      );
    case 'education':
      return (
        <section className={`${styles.frame} ${styles.education}`} data-tone="light">
          <Jamdani />
          <Chrome dark={false} active={8} />
          <div className={styles.eduGrid}>
            {schools.map((s) => (
              <article key={s.id} className={styles.sheerCard}>
                <p className={styles.mono}>
                  {s.location} · {s.dates}
                </p>
                <h2 className={styles.h2}>{s.name}</h2>
                <p>
                  <Rich text={s.degree} />
                </p>
              </article>
            ))}
          </div>
          <div className={styles.capBox}>
            {cap('education')}
            <Label n="7" beat="parallax through three sheer layers" />
          </div>
        </section>
      );
    case 'lab':
      return (
        <section className={`${styles.frame} ${styles.lab}`} data-tone="light">
          <Jute />
          <Chrome dark={false} active={9} />
          <div className={styles.labGrid}>
            {lab.map((p) => (
              <article key={p.slug} className={styles.tagCard}>
                <p className={styles.stamp}>{p.tags}</p>
                <h2 className={styles.h3}>{p.title}</h2>
                <p>
                  <Rich text={p.summary} />
                </p>
              </article>
            ))}
          </div>
          <div className={styles.capBox}>
            {cap('lab')}
            <Label n="8" beat="tags hang on jute, no cinema" />
          </div>
        </section>
      );
    case 'contact':
      return (
        <section className={`${styles.frame} ${styles.contact}`} data-tone="dark">
          <Chrome active={10} />
          <div className={styles.topBand}>
            <BorderBand
              variant="paithani"
              height={128}
              ground="zari-gold"
              line="paithani-green"
              accent="paithani-orange"
            />
          </div>
          <div className={styles.pallu}>
            <div className={styles.palluMotifs} aria-hidden="true">
              <GeometryMotif geometry={peacockPaithani} className={styles.peacockL} stroke={1.5} />
              <GeometryMotif geometry={lotusTop} className={styles.palluLotus} stroke={1.5} />
              <GeometryMotif geometry={peacockPaithani} className={styles.peacockR} stroke={1.5} />
            </div>
            <div className={styles.contactRow}>
              <div className={styles.contactBlock}>
                <h2 className={styles.h1}>{identity.contactHeadline}</h2>
                <p className={styles.btns}>
                  <span className={styles.btn}>Email</span>
                  <span className={styles.btnSecondary}>LinkedIn</span>
                  <span className={styles.btnSecondary}>GitHub</span>
                  <span className={styles.btnSecondary}>Résumé</span>
                </p>
              </div>
              <GeometryMotif geometry={yazhi} className={styles.yazhi} stroke={1.5} />
            </div>
          </div>
          <div className={styles.capBox}>
            {cap('contact')}
            <Label n="9" beat="the pallu widens; the guardian stands by" />
          </div>
        </section>
      );
    case 'finale': {
      const body = scenes.filter((s) => !['loom', 'hero', 'contact'].includes(s.id));
      return (
        <section className={`${styles.frame} ${styles.finale}`} data-tone="dark">
          <Chrome active={10} />
          <div className={styles.saree}>
            <div className={styles.sareeBorder}>
              <BorderBand variant="motif" motif="annapakshi" height={32} />
            </div>
            <div className={styles.sareeBody}>
              {body.map((s) => (
                <span
                  key={s.id}
                  className={styles.sareeBand}
                  style={{ background: `var(--${s.ground})` }}
                >
                  <span className={styles.sareeLabel}>{s.label}</span>
                </span>
              ))}
              <span className={styles.sareePallu}>
                <GeometryMotif
                  geometry={peacockPaithani}
                  className={styles.sareePeacock}
                  stroke={1.5}
                />
                <span className={styles.sareeLabel}>Contact</span>
              </span>
            </div>
          </div>
          <p className={styles.sitemapNote}>Border: Hero · Body: scenes 2–8 · Pallu: Contact</p>
          <div className={styles.capBox}>
            <Label n="9" beat="the whole saree, laid flat: a clickable sitemap" />
          </div>
        </section>
      );
    }
  }
}

export default async function StyleFrame({ params }: { params: Promise<{ scene: string }> }) {
  if (!showDesign) notFound();
  const { scene } = await params;
  if (!FRAMES.includes(scene as FrameId)) notFound();
  return (
    <main id="main" className={styles.main}>
      <Frame id={scene as FrameId} />
    </main>
  );
}
