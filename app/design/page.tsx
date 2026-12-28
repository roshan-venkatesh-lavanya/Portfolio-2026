import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { captions } from '@/content/captions';
import { BorderBand, type BandColor } from '@/src/components/BorderBand/BorderBand';
import { Caption } from '@/src/components/Caption';
import { Jharokha } from '@/src/components/Jharokha/Jharokha';
import { GeometryMotif } from '@/src/components/Motif/GeometryMotif';
import type { MotifGeometry } from '@/src/components/Motif/geometry';
import { annapakshi } from '@/src/components/Motif/annapakshi.geometry';
import { elephant } from '@/src/components/Motif/elephant.geometry';
import { jharokhaPortrait } from '@/src/components/Motif/jharokha.geometry';
import { kolamChain, kolamKnot } from '@/src/components/Motif/kolam.geometry';
import { maangaSet } from '@/src/components/Motif/maanga.geometry';
import { leaf, lotusBloom, lotusBud, lotusTop } from '@/src/components/Motif/lotus.geometry';
import { peacockKalamkari, peacockPaithani } from '@/src/components/Motif/peacock.geometry';
import { vineTile } from '@/src/components/Motif/vine.geometry';
import { yazhi } from '@/src/components/Motif/yazhi.geometry';
import { PunchCard } from '@/src/components/PunchCard';
import { showDesign } from '@/src/lib/design-gate';
import buttons from '@/src/components/sections/sections.module.css';
import styles from './design.module.css';

export const metadata: Metadata = {
  title: 'Design system',
  robots: { index: false, follow: false },
};

const motifs: [string, MotifGeometry][] = [
  ['Annapakshi emblem', annapakshi],
  ['Maanga · floral', maangaSet[0]],
  ['Maanga · striped', maangaSet[1]],
  ['Maanga · dotted', maangaSet[2]],
  ['Maanga · scalloped', maangaSet[3]],
  ['Maanga · lattice', maangaSet[4]],
  ['Peacock · Kalamkari', peacockKalamkari],
  ['Peacock · Paithani', peacockPaithani],
  ['Lotus · bloom', lotusBloom],
  ['Lotus · top', lotusTop],
  ['Lotus · bud', lotusBud],
  ['Leaf', leaf],
  ['Vine tile', vineTile],
  ['Elephant · Patola', elephant],
  ['Yazhi guardian', yazhi],
  ['Kolam · chain', kolamChain],
  ['Kolam · knot', kolamKnot],
  ['Jharokha arch', jharokhaPortrait],
];

const temples: [BandColor, BandColor, BandColor][] = [
  ['silk-maroon', 'zari-gold', 'zari-gold'],
  ['ground-muslin', 'zari-antique', 'madder-red'],
  ['zari-gold', 'zari-gold', 'paithani-orange'],
  ['ground-pichwai', 'zari-gold', 'zari-gold'],
];

/** Phase 2 review sheet: every component and motif on light and dark grounds. */
export default function DesignSheet() {
  if (!showDesign) notFound();
  return (
    <main id="main" className={styles.page}>
      <header className={styles.intro} data-tone="dark">
        <h1>Design system</h1>
        <p>
          Phase 2 review sheet: motifs, border bands, jharokha frames, captions, buttons and focus
          states. Not linked from the site; hidden in production.
        </p>
      </header>

      <section aria-labelledby="motifs" className={styles.block} data-tone="light">
        <h2 id="motifs">Motif library</h2>
        <ul className={styles.motifs}>
          {motifs.map(([name, g]) => (
            <li key={name}>
              <div className={styles.pair}>
                <div className={styles.light}>
                  <GeometryMotif geometry={g} className={styles.motif} />
                </div>
                <div className={styles.dark}>
                  <GeometryMotif geometry={g} className={styles.motif} />
                </div>
              </div>
              <p className={styles.label}>{name}</p>
            </li>
          ))}
          <li>
            <div className={styles.pair}>
              <div className={styles.light}>
                <PunchCard className={styles.motif} />
              </div>
              <div className={styles.dark}>
                <PunchCard className={styles.motif} />
              </div>
            </div>
            <p className={styles.label}>Jacquard punch card</p>
          </li>
        </ul>
        <div className={styles.sizes}>
          <span className={styles.label}>Emblem at 96 / 48 / 32 / 24 px</span>
          {[96, 48, 32, 24].map((s) => (
            <GeometryMotif key={s} geometry={annapakshi} size={s} />
          ))}
          <span className={styles.label}>Maanga bullets at 16 px</span>
          {maangaSet.map((g, i) => (
            <GeometryMotif key={i} geometry={g} size={16} stroke={1.25} />
          ))}
        </div>
      </section>

      <section aria-labelledby="bands" className={styles.block} data-tone="dark">
        <h2 id="bands">Border bands</h2>
        <p className={styles.label}>Temple teeth · 64, 40, 24 px · four colourways</p>
        <div className={styles.bands}>
          {temples.map(([ground, line, accent], i) => (
            <div key={i} className={styles.bandBox} style={{ background: `var(--${ground})` }}>
              <BorderBand
                variant="temple"
                height={[64, 40, 40, 24][i]}
                line={line}
                accent={accent}
              />
              <BorderBand variant="temple" height={24} line={line} accent={accent} flip />
            </div>
          ))}
        </div>
        <p className={styles.label}>Zari stripe · 24 and 40 px</p>
        <div className={styles.bands}>
          <BorderBand variant="zari" height={24} />
          <BorderBand variant="zari" height={40} ground="ground-kajal" />
          <BorderBand variant="zari" height={40} ground="ground-mughal" line="haldi" />
        </div>
        <p className={styles.label}>Motif rows · maanga, annapakshi, elephant, kolam</p>
        <div className={styles.bands}>
          <BorderBand variant="motif" motif="maanga" height={56} />
          <BorderBand variant="motif" motif="annapakshi" height={56} ground="ground-kajal" />
          <BorderBand variant="motif" motif="lotus" height={48} ground="ground-pichwai" />
          <BorderBand
            variant="motif"
            motif="elephant"
            height={48}
            ground="madder-red"
            line="ivory"
          />
          <BorderBand
            variant="motif"
            motif="kolam"
            height={32}
            ground="ground-muslin"
            line="terracotta-line"
          />
        </div>
        <p className={styles.label}>Paithani vine · 128 px finale and 64 px</p>
        <div className={styles.bands}>
          <BorderBand
            variant="paithani"
            height={128}
            ground="zari-gold"
            line="paithani-green"
            accent="paithani-orange"
          />
          <BorderBand
            variant="paithani"
            height={64}
            ground="zari-gold"
            line="paithani-green"
            accent="paithani-orange"
          />
        </div>
        <p className={styles.label}>A Kanchipuram stack: zari, temple, motif row</p>
        <div className={styles.stack}>
          <BorderBand variant="zari" height={24} />
          <BorderBand variant="motif" motif="annapakshi" height={64} />
          <BorderBand variant="temple" height={40} accent="zari-gold" line="silk-maroon" />
        </div>
      </section>

      <section aria-labelledby="frames" className={styles.block} data-tone="light">
        <h2 id="frames">Jharokha frames</h2>
        <div className={styles.frames}>
          <figure>
            <Jharokha ratio={4 / 5}>
              <div className={styles.placeholder}>Portrait 4:5</div>
            </Jharokha>
            <figcaption className={styles.label}>Portrait · 4:5</figcaption>
          </figure>
          <figure>
            <Jharokha ratio={16 / 10}>
              <div className={styles.placeholder}>Project media 16:10</div>
            </Jharokha>
            <figcaption className={styles.label}>Project media · 16:10</figcaption>
          </figure>
          <figure data-tone="dark" className={styles.darkFigure}>
            <Jharokha ratio={16 / 10}>
              <div className={`${styles.placeholder} ${styles.placeholderDark}`}>On dark</div>
            </Jharokha>
            <figcaption className={styles.label}>On a dark ground</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="ui" className={styles.block} data-tone="light">
        <h2 id="ui">Captions, buttons, focus</h2>
        <Caption parts={captions.hero ?? []} />
        <Caption parts={captions.about ?? []} />
        <div className={styles.uiRow}>
          <div className={styles.light}>
            <a className={buttons.btn} href="#ui">
              Primary
            </a>
            <a className={buttons.btnSecondary} href="#ui">
              Secondary
            </a>
            <a className={`${buttons.btnSecondary} ${styles.forceFocus}`} href="#ui">
              Focused
            </a>
            <a className={styles.forceFocus} href="#ui">
              Focused link
            </a>
          </div>
          <div className={styles.dark} data-tone="dark">
            <a className={buttons.btn} href="#ui">
              Primary
            </a>
            <a className={buttons.btnSecondary} href="#ui">
              Secondary
            </a>
            <a className={`${buttons.btn} ${styles.forceFocus}`} href="#ui">
              Focused
            </a>
            <a className={styles.forceFocus} href="#ui">
              Focused link
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
