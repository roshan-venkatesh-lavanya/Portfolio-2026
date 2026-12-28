/**
 * SVG textile textures for the Phase 2 style frames. Static stand-ins for the
 * shaders that arrive in Phases 3–5; every pattern is generated in code.
 */
import { elephant } from '@/src/components/Motif/elephant.geometry';
import { lotusTop } from '@/src/components/Motif/lotus.geometry';
import type { MotifGeometry } from '@/src/components/Motif/geometry';
import type { IkatMotif } from '@/content/types';

const v = (t: string) => `var(--${t})`;

/** Strokes of a motif inside a pattern; stroke width given in pattern px. */
export function Art({
  g,
  x = 0,
  y = 0,
  size,
  stroke = 1.25,
  fill = false,
}: {
  g: MotifGeometry;
  x?: number;
  y?: number;
  size: number;
  stroke?: number;
  fill?: boolean;
}) {
  const [, , w, h] = g.viewBox.split(/\s+/).map(Number) as [number, number, number, number];
  const k = size / Math.max(w, h);
  return (
    <g
      transform={`translate(${x} ${y}) scale(${k})`}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke / k}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {fill
        ? g.fills?.map((d, i) => (
            <path key={`f${i}`} d={d} fill="currentColor" opacity={0.18} stroke="none" />
          ))
        : null}
      {g.strokes.map((d, i) => (
        <path key={i} d={d} />
      ))}
      {g.dots?.map(([cx, cy, r], i) => (
        <circle key={`d${i}`} cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
      ))}
    </g>
  );
}

/** Paper grain for muslin grounds, at 3–5% as the requirements set. */
export function Grain({ opacity = 0.05 }: { opacity?: number }) {
  return (
    <svg className="tex" aria-hidden="true" width="100%" height="100%">
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" opacity={opacity} />
    </svg>
  );
}

/** Kanchipuram body: an all-over gold lotus butta on maroon, with a slow sheen. */
export function KanchiBody() {
  return (
    <svg
      className="tex"
      aria-hidden="true"
      width="100%"
      height="100%"
      style={{ color: v('zari-gold') }}
    >
      <defs>
        <pattern id="butta" width="96" height="96" patternUnits="userSpaceOnUse">
          <g opacity="0.32">
            <Art g={lotusTop} x={8} y={8} size={32} stroke={1} />
            <Art g={lotusTop} x={56} y={56} size={32} stroke={1} />
          </g>
        </pattern>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="0.65" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#butta)" />
      <rect width="100%" height="100%" fill="url(#sheen)" />
    </svg>
  );
}

/** Madras: six warp bands crossed by weft bands; checks form where they cross. */
export function Madras({ colors, crossAt }: { colors: string[]; crossAt: number }) {
  const n = colors.length;
  return (
    <svg
      className="tex"
      aria-hidden="true"
      viewBox="0 0 600 400"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
    >
      {colors.map((c, i) => (
        <rect
          key={`w${i}`}
          x={i * (600 / n) + 18}
          width={600 / n - 36}
          height="400"
          fill={v(c)}
          opacity="0.85"
        />
      ))}
      {colors.map((c, i) => (
        <rect
          key={`f${i}`}
          y={crossAt + i * 26}
          width="600"
          height="14"
          fill={v(c)}
          opacity="0.55"
          style={{ mixBlendMode: 'screen' }}
        />
      ))}
      {Array.from({ length: 80 }, (_, i) => (
        <line
          key={`t${i}`}
          x1={i * 7.5}
          x2={i * 7.5}
          y1="0"
          y2="400"
          stroke="#000"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

/** Patola: a lattice of stepped elephants and lotus roundels, feathered at the edges. */
export function Patola({ feather = 3 }: { feather?: number }) {
  const ele = elephant.strokes[0]!;
  return (
    <svg className="tex" aria-hidden="true" width="100%" height="100%">
      <defs>
        <filter id="pfeather" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.02" numOctaves="2" seed="4" />
          <feDisplacementMap
            in="SourceGraphic"
            scale={feather}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <pattern id="patola" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill={v('madder-red')} />
          <path d="M80 0L160 80L80 160L0 80Z" fill={v('indigo')} />
          <path d="M80 10L150 80L80 150L10 80Z" fill="none" stroke={v('haldi')} strokeWidth="6" />
          <path d="M80 28L132 80L80 132L28 80Z" fill={v('ivory')} />
          <g transform="translate(52 64) scale(1)">
            <path d={ele} fill={v('madder-red')} />
          </g>
          {[
            [0, 0],
            [160, 0],
            [0, 160],
            [160, 160],
          ].map(([x, y]) => (
            <g key={`${x}${y}`} style={{ color: v('paithani-green') }}>
              <circle cx={x} cy={y} r="22" fill={v('haldi')} />
              <Art g={lotusTop} x={(x ?? 0) - 18} y={(y ?? 0) - 18} size={36} stroke={2} />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#patola)" filter="url(#pfeather)" />
    </svg>
  );
}

/** One ikat panel: the project's motif in its colourway; feathered unless aligned. */
export function Ikat({
  motif,
  a,
  b,
  id,
  feather,
}: {
  motif: IkatMotif;
  a: string;
  b: string;
  id: string;
  feather: number;
}) {
  const shape: Record<IkatMotif, React.ReactNode> = {
    diamond: <path d="M30 4L56 30L30 56L4 30Z M30 18L42 30L30 42L18 30Z" fillRule="evenodd" />,
    flame: (
      <path
        d="M30 4C40 18 50 26 44 42C40 52 20 52 16 42C10 26 22 22 30 4Z M30 26C34 32 36 38 30 46C24 38 26 32 30 26Z"
        fillRule="evenodd"
      />
    ),
    chevron: <path d="M4 14L30 34L56 14V26L30 46L4 26Z" />,
    lozenge: (
      <path
        d="M30 2H36V10H46V20H56V40H46V50H36V58H24V50H14V40H4V20H14V10H24V2Z M30 20H34V26H40V34H34V40H26V34H20V26H26V20Z"
        fillRule="evenodd"
      />
    ),
  };
  return (
    <svg className="tex" aria-hidden="true" width="100%" height="100%">
      <defs>
        <filter id={`f${id}`} x="-5%" y="0" width="110%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.6" numOctaves="2" seed="7" />
          <feDisplacementMap
            in="SourceGraphic"
            scale={feather}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <pattern id={`p${id}`} width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill={v(b)} opacity="0.35" />
          <g fill={v(a)}>{shape[motif]}</g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#p${id})`} filter={`url(#f${id})`} />
    </svg>
  );
}

/** Leheriya: diagonal resist-dyed waves with soft edges. */
export function Leheriya() {
  const colors = ['rani-pink', 'haldi', 'indigo', 'leaf-sage', 'paithani-orange'];
  return (
    <svg className="tex" aria-hidden="true" width="100%" height="100%">
      <defs>
        <filter id="lblur">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <pattern
          id="leh"
          width="150"
          height="150"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-32)"
        >
          {colors.map((c, i) => (
            <path
              key={c}
              d={`M0 ${i * 30 + 8} C 37 ${i * 30}, 75 ${i * 30 + 16}, 112 ${i * 30 + 8} S 150 ${i * 30}, 150 ${i * 30 + 8} V ${i * 30 + 26} C 112 ${i * 30 + 18}, 75 ${i * 30 + 34}, 37 ${i * 30 + 26} S 0 ${i * 30 + 18}, 0 ${i * 30 + 26}Z`}
              fill={v(c)}
              opacity="0.9"
            />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#leh)" filter="url(#lblur)" />
    </svg>
  );
}

/** Bandhani: a patoda dot grid of tied rings in diamond clusters; some dots untied. */
export function Bandhani() {
  return (
    <svg className="tex" aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id="bdh" width="84" height="84" patternUnits="userSpaceOnUse">
          {[
            [42, 18],
            [30, 30],
            [54, 30],
            [18, 42],
            [42, 42],
            [66, 42],
            [30, 54],
            [54, 54],
            [42, 66],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={i === 4 ? 5 : 4} fill={i === 4 ? v('haldi') : v('ivory')} />
              <circle cx={x} cy={y} r="1.6" fill={v('ground-mughal')} />
            </g>
          ))}
          <circle cx="0" cy="0" r="4" fill={v('paithani-orange')} />
          <circle cx="84" cy="0" r="4" fill={v('paithani-orange')} />
          <circle cx="0" cy="84" r="4" fill={v('paithani-orange')} />
          <circle cx="84" cy="84" r="4" fill={v('paithani-orange')} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#bdh)" />
    </svg>
  );
}

/** Jamdani: small inlaid motifs (crosses and flowers) floating in sheer muslin. */
export function Jamdani() {
  const items = [
    { x: 8, y: 14, c: 'madder-red', k: 'x', d: 0.9 },
    { x: 22, y: 64, c: 'paithani-green', k: 'f', d: 0.6 },
    { x: 36, y: 30, c: 'haldi', k: 'f', d: 1 },
    { x: 52, y: 78, c: 'ink', k: 'x', d: 0.7 },
    { x: 66, y: 18, c: 'paithani-green', k: 'x', d: 0.8 },
    { x: 78, y: 52, c: 'madder-red', k: 'f', d: 1 },
    { x: 90, y: 26, c: 'haldi', k: 'x', d: 0.6 },
    { x: 14, y: 88, c: 'haldi', k: 'f', d: 0.8 },
    { x: 88, y: 86, c: 'ink', k: 'f', d: 0.7 },
    { x: 44, y: 8, c: 'rani-pink', k: 'f', d: 0.6 },
  ];
  return (
    <div className="tex" aria-hidden="true">
      {[0, 1, 2].map((layer) => (
        <div key={layer} className={`jamdaniLayer jamdaniLayer${layer}`} />
      ))}
      {items.map((it, i) => (
        <svg
          key={i}
          viewBox="-10 -10 20 20"
          className="jamdaniMotif"
          style={{
            left: `${it.x}%`,
            top: `${it.y}%`,
            width: `${18 + it.d * 22}px`,
            opacity: 0.55 + it.d * 0.4,
          }}
        >
          {it.k === 'x' ? (
            <path d="M-2 -9H2V-2H9V2H2V9H-2V2H-9V-2H-2Z" fill={v(it.c)} />
          ) : (
            <g fill={v(it.c)}>
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} cx="0" cy="-5" rx="2.6" ry="4.4" transform={`rotate(${a})`} />
              ))}
              <circle r="2" fill={v('ivory')} />
            </g>
          )}
        </svg>
      ))}
    </div>
  );
}

/** Jute: a coarse, honest plain weave. */
export function Jute() {
  return (
    <svg className="tex" aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id="jute" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill={v('jute')} />
          <rect x="0" y="1" width="6" height="4" rx="2" fill="#000" opacity="0.12" />
          <rect x="6" y="7" width="6" height="4" rx="2" fill="#000" opacity="0.12" />
          <rect x="7" y="0" width="4" height="6" rx="2" fill="#fff" opacity="0.12" />
          <rect x="1" y="6" width="4" height="6" rx="2" fill="#fff" opacity="0.12" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#jute)" />
    </svg>
  );
}
