import { useId } from 'react';
import { templeTooth } from '../BorderBand/bands';
import { floatsPath, techBand } from './weave';

/**
 * Nesavu: a South Indian handloom drawn in code. A Jacquard card chain rides
 * above the loom, harness cords lift the warp, the shuttle carries a zari weft,
 * and the cloth already woven shows a gold border whose floats spell
 * technology: code brackets, a chip, ROSHAN in binary, a circuit, a small
 * neural net. Original artwork, generated, not traced.
 */
const W = 1200;
const H = 400;
const WARP_X0 = 48;
const CELL_W = 8;
const COLS = (W - WARP_X0 * 2) / CELL_W; // 138 warp threads
const CELL_H = 6;
const WORD = 'ROSHAN';

const f = (n: number) => +n.toFixed(1);

function Card({
  x,
  y,
  rot,
  front = false,
}: {
  x: number;
  y: number;
  rot: number;
  front?: boolean;
}) {
  const bits = [...WORD].map((ch) => ch.charCodeAt(0).toString(2).padStart(8, '0'));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} data-l={front ? 'front' : 'card'}>
      <rect x="-40" y="-26" width="80" height="52" rx="2" fill="var(--ivory)" />
      <circle cx="-34" cy="0" r="2.4" fill="var(--ground-kajal)" />
      <circle cx="34" cy="0" r="2.4" fill="var(--ground-kajal)" />
      {front
        ? bits.map((b, c) =>
            [...b].map((bit, r) =>
              bit === '1' ? (
                <rect
                  key={`${c}${r}`}
                  x={-24 + c * 8.4}
                  y={-21 + r * 5.3}
                  width="4.6"
                  height="3.4"
                  fill="var(--ground-kajal)"
                  data-l="hole"
                />
              ) : null,
            ),
          )
        : Array.from({ length: 18 }, (_, i) => (
            <rect
              key={i}
              x={-24 + (i % 6) * 8.4}
              y={-18 + Math.floor(i / 6) * 13 + ((i * 7) % 3) * 3}
              width="4.6"
              height="3.4"
              fill="var(--ground-kajal)"
              opacity="0.8"
            />
          ))}
    </g>
  );
}

export function Loom({ className, title = true }: { className?: string; title?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const band = techBand(COLS);
  const clothTop = 284;
  const motifTop = clothTop + 14;
  const tooth = templeTooth(24, 30);
  const warps = Array.from({ length: COLS }, (_, i) => WARP_X0 + i * CELL_W + CELL_W / 2);
  // The card chain loops over the jacquard head in a shallow arc.
  const cards = Array.from({ length: 9 }, (_, i) => {
    const t = (i - 4) / 4;
    return { x: 600 + t * 330, y: 58 - (1 - t * t) * 26, rot: t * 16 };
  });
  return (
    <svg
      className={className}
      data-loom
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      focusable="false"
      {...(title ? { role: 'img', 'aria-labelledby': `${id}t` } : { 'aria-hidden': true })}
    >
      {title ? (
        <title id={`${id}t`}>
          A handloom, its Jacquard punch cards spelling ROSHAN, weaving a silk border whose gold
          threads form code brackets, a chip, a circuit and a small neural network
        </title>
      ) : null}
      <defs>
        <linearGradient
          id={`${id}z`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="90"
          y2="40"
          spreadMethod="reflect"
        >
          <stop offset="0" style={{ stopColor: 'var(--gold-tissue)' }} />
          <stop offset="0.4" style={{ stopColor: 'var(--zari-gold)' }} />
          <stop offset="0.55" style={{ stopColor: 'var(--zari-highlight)' }} />
          <stop offset="0.7" style={{ stopColor: 'var(--zari-gold)' }} />
          <stop offset="1" style={{ stopColor: 'var(--gold-tissue)' }} />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
        {/* Plain weave: warp over, weft over, alternating each pick. */}
        <pattern
          id={`${id}p`}
          x={WARP_X0}
          y={clothTop}
          width={CELL_W * 2}
          height={CELL_H * 2}
          patternUnits="userSpaceOnUse"
        >
          <rect width={CELL_W * 2} height={CELL_H * 2} fill="var(--silk-maroon)" />
          <rect
            x="1"
            y="0.5"
            width={CELL_W - 2}
            height={CELL_H - 1}
            rx="1.5"
            fill="#fff"
            opacity="0.07"
          />
          <rect
            x={CELL_W + 1}
            y={CELL_H + 0.5}
            width={CELL_W - 2}
            height={CELL_H - 1}
            rx="1.5"
            fill="#fff"
            opacity="0.07"
          />
          <rect x={CELL_W} y="0" width={CELL_W} height={CELL_H} fill="#000" opacity="0.12" />
          <rect x="0" y={CELL_H} width={CELL_W} height={CELL_H} fill="#000" opacity="0.12" />
        </pattern>
        <pattern
          id={`${id}k`}
          x={WARP_X0}
          y={H - 30}
          width="24"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <path d={tooth.tooth} fill={`url(#${id}z) var(--zari-gold)`} />
          <rect
            y={30 - tooth.strip}
            width="24"
            height={tooth.strip}
            fill={`url(#${id}z) var(--zari-gold)`}
          />
        </pattern>
        {/* Cinema reveals the woven border behind the shuttle by growing this rect. */}
        <clipPath id={`${id}r`} clipPathUnits="userSpaceOnUse">
          <rect x="0" y="0" width={W} height={H} data-l="reveal" />
        </clipPath>
      </defs>

      {/* Loom frame: two posts and the breast beam, in jute-brown wood */}
      <g fill="var(--jute)">
        <rect x="14" y="92" width="16" height={H - 92} rx="3" />
        <rect x={W - 30} y="92" width="16" height={H - 92} rx="3" />
        <rect x="14" y="86" width={W - 28} height="12" rx="3" />
      </g>

      {/* Jacquard card chain over the head */}
      <path
        d={`M${cards[0]!.x} ${cards[0]!.y} Q600 4 ${cards.at(-1)!.x} ${cards.at(-1)!.y}`}
        fill="none"
        stroke="var(--zari-antique)"
        strokeWidth="1.5"
      />
      <g data-l="chain">
        {cards.map((c, i) => (
          <Card key={i} {...c} front={i === 4} />
        ))}
      </g>

      {/* Harness cords from the jacquard down to the heddles */}
      <g stroke="var(--ivory)" strokeWidth="0.7" opacity="0.32" data-l="cords">
        {warps
          .filter((_, i) => i % 3 === 0)
          .map((x, i) => (
            <line key={i} x1={f(330 + (x / W) * 540)} y1="98" x2={x} y2="196" />
          ))}
      </g>
      <rect x="30" y="194" width={W - 60} height="4" fill="var(--zari-antique)" />

      {/* Warp: silk threads, lifted and lowered into a shed */}
      <g strokeWidth="1.1">
        {warps.map((x, i) => (
          <path
            key={i}
            d={`M${x} 198 L${x} ${i % 2 ? 250 : 258} L${x} ${clothTop}`}
            stroke={i % 6 === 0 ? 'var(--zari-gold)' : 'var(--ivory)'}
            opacity={i % 6 === 0 ? 0.9 : 0.55}
            fill="none"
          />
        ))}
      </g>

      {/* Reed (beater) */}
      <rect x="30" y="232" width={W - 60} height="9" rx="2" fill="var(--jute)" />
      <g stroke="var(--ground-kajal)" strokeWidth="1" opacity="0.5">
        {warps
          .filter((_, i) => i % 2 === 0)
          .map((x, i) => (
            <line key={i} x1={x} y1="233" x2={x} y2="240" />
          ))}
      </g>

      {/* The shuttle mid-pass, trailing its zari weft through the shed */}
      <line
        x1={WARP_X0}
        y1="262"
        x2="760"
        y2="262"
        stroke={`url(#${id}z) var(--zari-gold)`}
        strokeWidth="2.2"
        data-l="weft"
      />
      <g transform="translate(760 262)" data-l="shuttle">
        <path
          d="M0 0 C 24 -13, 112 -13, 140 0 C 112 13, 24 13, 0 0 Z"
          fill="var(--jute)"
          stroke="var(--ground-kajal)"
          strokeWidth="1"
        />
        <rect x="46" y="-5" width="48" height="10" rx="5" fill={`url(#${id}z) var(--zari-gold)`} />
      </g>

      {/* The woven cloth: silk ground, zari stripes, the tech border, temple teeth */}
      <rect
        x={WARP_X0}
        y={clothTop}
        width={W - WARP_X0 * 2}
        height={H - clothTop}
        fill={`url(#${id}p)`}
      />
      <g fill={`url(#${id}z) var(--zari-gold)`}>
        <rect x={WARP_X0} y={clothTop + 4} width={W - WARP_X0 * 2} height="2" />
        <rect x={WARP_X0} y={motifTop + CELL_H * 9 + 6} width={W - WARP_X0 * 2} height="2" />
        <rect x={WARP_X0} y={motifTop + CELL_H * 9 + 11} width={W - WARP_X0 * 2} height="1" />
        <path
          d={floatsPath(band, CELL_W, CELL_H, WARP_X0, motifTop)}
          clipPath={`url(#${id}r)`}
          data-l="floats"
        />
      </g>
      <rect x={WARP_X0} y={H - 30} width={W - WARP_X0 * 2} height="30" fill={`url(#${id}k)`} />
      <rect
        x={WARP_X0}
        y={clothTop}
        width={W - WARP_X0 * 2}
        height={H - clothTop}
        fill={`url(#${id}w)`}
      />
    </svg>
  );
}
