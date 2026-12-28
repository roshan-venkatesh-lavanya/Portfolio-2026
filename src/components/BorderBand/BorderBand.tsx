import { useId } from 'react';
import type { MotifGeometry } from '@/src/components/Motif/geometry';
import { annapakshi } from '@/src/components/Motif/annapakshi.geometry';
import { elephant } from '@/src/components/Motif/elephant.geometry';
import { kolamChain } from '@/src/components/Motif/kolam.geometry';
import { lotusBloom, lotusTop } from '@/src/components/Motif/lotus.geometry';
import { maangaDotted } from '@/src/components/Motif/maanga.geometry';
import { peacockPaithani } from '@/src/components/Motif/peacock.geometry';
import { vineSlots, vineTile } from '@/src/components/Motif/vine.geometry';
import { TWILL, TWILL_TILE, ZARI_LINES, templeTooth } from './bands';
import styles from './BorderBand.module.css';

/** Colour tokens a band may use; resolved to CSS custom properties. */
export type BandColor =
  | 'zari-gold'
  | 'zari-antique'
  | 'gold-tissue'
  | 'silk-maroon'
  | 'ground-kajal'
  | 'ground-mughal'
  | 'ground-pichwai'
  | 'ground-muslin'
  | 'paithani-orange'
  | 'paithani-green'
  | 'madder-red'
  | 'terracotta-line'
  | 'indigo'
  | 'ikat-indigo'
  | 'ground-muslin-deep'
  | 'ink'
  | 'ivory'
  | 'haldi'
  | 'jute';

const MOTIFS = {
  maanga: maangaDotted,
  annapakshi,
  elephant,
  kolam: kolamChain,
  lotus: lotusTop,
} satisfies Record<string, MotifGeometry>;

export type BandMotif = keyof typeof MOTIFS;

export interface BorderBandProps {
  variant: 'temple' | 'zari' | 'motif' | 'paithani';
  /**
   * 24–64 px, the range the requirements set for border bands. The Paithani
   * vine may grow to 128 px: in the finale it is the subject, not a frame.
   */
  height?: number;
  ground?: BandColor;
  line?: BandColor;
  accent?: BandColor;
  motif?: BandMotif;
  /** Mirror vertically: temple teeth point down, for the top edge of a body. */
  flip?: boolean;
  className?: string;
}

/**
 * A saree border band: decorative, always aria-hidden, drawn as one SVG
 * pattern that tiles across any width without JavaScript.
 */
export function BorderBand({
  variant,
  height = 40,
  ground = 'silk-maroon',
  line = 'zari-gold',
  accent = 'paithani-orange',
  motif = 'maanga',
  flip = false,
  className,
}: BorderBandProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const h = Math.min(variant === 'paithani' ? 128 : 64, Math.max(24, height));
  // Zari gold paints with a metallic gradient so it catches the light like
  // real gold thread; every other colour is flat.
  const paint = (c: BandColor) =>
    c === 'zari-gold' ? `url(#${id}z) var(--zari-gold)` : `var(--${c})`;
  const vars = {
    '--band-ground': paint(ground),
    '--band-line': paint(line),
    '--band-accent': paint(accent),
    height: `${h}px`,
  } as React.CSSProperties;
  const metal = (
    <linearGradient
      id={`${id}z`}
      gradientUnits="userSpaceOnUse"
      x1="0"
      y1="0"
      x2={f(h * 2.4)}
      y2={h}
      spreadMethod="reflect"
    >
      <stop offset="0" style={{ stopColor: 'var(--gold-tissue)' }} />
      <stop offset="0.38" style={{ stopColor: 'var(--zari-gold)' }} />
      <stop offset="0.52" style={{ stopColor: 'var(--zari-highlight)' }} />
      <stop offset="0.66" style={{ stopColor: 'var(--zari-gold)' }} />
      <stop offset="1" style={{ stopColor: 'var(--gold-tissue)' }} />
    </linearGradient>
  );

  let defs: React.ReactNode;
  let body: React.ReactNode;

  if (variant === 'temple') {
    const w = Math.round(h * 0.8);
    const { tooth, strip } = templeTooth(w, h);
    defs = (
      <pattern id={`${id}p`} width={w} height={h} patternUnits="userSpaceOnUse">
        <path d={tooth} className={styles.accent} />
        <rect y={h - strip} width={w} height={strip} className={styles.accent} />
        <path d={`M0 ${h - strip * 0.45}H${w}`} className={styles.line} strokeWidth={1} />
      </pattern>
    );
    body = <rect width="100%" height={h} fill={`url(#${id}p)`} />;
  } else if (variant === 'zari') {
    defs = (
      <pattern id={`${id}t`} width={TWILL_TILE} height={TWILL_TILE} patternUnits="userSpaceOnUse">
        <path d={TWILL} className={styles.line} strokeWidth={0.75} opacity={0.55} />
      </pattern>
    );
    body = (
      <>
        <rect width="100%" height={h} className={styles.ground} />
        <rect y={h * 0.34} width="100%" height={h * 0.32} fill={`url(#${id}t)`} />
        {ZARI_LINES.map(([y, sw]) => (
          <line
            key={y}
            x1="0"
            x2="100%"
            y1={f(y * h)}
            y2={f(y * h)}
            className={styles.line}
            strokeWidth={sw}
          />
        ))}
      </>
    );
  } else if (variant === 'paithani') {
    // Vine on the gold band, temple teeth along the bottom edge.
    const teethH = Math.round(h * 0.28);
    const vineH = h - teethH;
    const s = vineH / 80;
    const tw = 240 * s;
    const sw = 1.5 / s;
    const place = (g: MotifGeometry, slot: { x: number; y: number; size: number }) => {
      const [, , vw, vh] = g.viewBox.split(/\s+/).map(Number) as [number, number, number, number];
      const k = (slot.size * 1.08) / Math.max(vw, vh);
      return (
        <g
          transform={`translate(${f(slot.x - (vw * k) / 2)} ${f(slot.y - (vh * k) / 2)}) scale(${f(k)})`}
          strokeWidth={f(sw / k)}
        >
          <Geo g={g} />
        </g>
      );
    };
    const tooth = templeTooth(Math.round(teethH * 0.8), teethH);
    const toothW = Math.round(teethH * 0.8);
    defs = (
      <>
        <pattern id={`${id}v`} width={f(tw)} height={vineH} patternUnits="userSpaceOnUse">
          <g
            transform={`scale(${f(s)})`}
            className={styles.line}
            strokeWidth={f(sw)}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <Geo g={vineTile} />
            {place(lotusBloom, vineSlots.crest)}
            {place(peacockPaithani, vineSlots.trough)}
          </g>
        </pattern>
        <pattern
          id={`${id}p`}
          y={vineH}
          width={toothW}
          height={teethH}
          patternUnits="userSpaceOnUse"
        >
          <path d={tooth.tooth} className={styles.accent} />
          <rect
            y={teethH - tooth.strip}
            width={toothW}
            height={tooth.strip}
            className={styles.accent}
          />
        </pattern>
      </>
    );
    body = (
      <>
        <rect width="100%" height={h} className={styles.ground} />
        <rect width="100%" height={vineH} fill={`url(#${id}v)`} />
        <rect y={vineH} width="100%" height={teethH} fill={`url(#${id}p)`} />
      </>
    );
  } else {
    const g = MOTIFS[motif];
    const [, , vw, vh] = g.viewBox.split(/\s+/).map(Number) as [number, number, number, number];
    const mh = h * 0.56;
    const s = mh / vh;
    const mw = vw * s;
    const gap = motif === 'kolam' ? mh * 0.4 : mh * 0.7;
    const tw = mw + gap;
    const ty = (h - mh) / 2;
    defs = (
      <pattern id={`${id}m`} width={f(tw)} height={h} patternUnits="userSpaceOnUse">
        <g
          transform={`translate(${f(gap / 2)} ${f(ty)}) scale(${f(s)})`}
          className={styles.line}
          strokeWidth={f(1.5 / s)}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {g.strokes.map((d, i) => (
            <path key={i} d={d} />
          ))}
          {g.dots?.map(([cx, cy, r], i) => (
            <circle key={`d${i}`} cx={cx} cy={cy} r={r} className={styles.dot} />
          ))}
        </g>
      </pattern>
    );
    body = (
      <>
        <rect width="100%" height={h} className={styles.ground} />
        <rect width="100%" height={h} fill={`url(#${id}m)`} />
        {[0.08, 0.14, 0.86, 0.92].map((y) => (
          <line
            key={y}
            x1="0"
            x2="100%"
            y1={f(y * h)}
            y2={f(y * h)}
            className={styles.line}
            strokeWidth={1}
          />
        ))}
      </>
    );
  }

  return (
    <div
      className={`${styles.band} ${flip ? styles.flip : ''} ${className ?? ''}`}
      style={vars}
      aria-hidden="true"
      data-band={variant}
    >
      <svg width="100%" height={h} focusable="false">
        <defs>
          {metal}
          {defs}
        </defs>
        {body}
      </svg>
    </div>
  );
}

const f = (n: number) => +n.toFixed(2);

/** A motif's strokes, fills and dots inside a band pattern (stroke set by the parent). */
function Geo({ g }: { g: MotifGeometry }) {
  return (
    <>
      {g.fills?.map((d, i) => (
        <path key={`f${i}`} d={d} className={styles.fill} />
      ))}
      {g.strokes.map((d, i) => (
        <path key={i} d={d} fill="none" />
      ))}
      {g.dots?.map(([cx, cy, r], i) => (
        <circle key={`d${i}`} cx={cx} cy={cy} r={r} className={styles.dot} />
      ))}
    </>
  );
}
