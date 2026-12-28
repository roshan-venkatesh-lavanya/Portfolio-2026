/**
 * Jacquard punch card drawn in code. Each column is one 8-bit ASCII
 * character of ROSHAN, most significant bit at the top; a hole is a 1.
 * Original artwork, generated, not traced.
 */
const WORD = 'ROSHAN';
const BITS = [...WORD].map((ch) => ch.charCodeAt(0).toString(2).padStart(8, '0'));

export function PunchCard({ className }: { className?: string }) {
  const colW = 28;
  const rowH = 22;
  const padX = 64;
  const padY = 34;
  const w = padX * 2 + colW * WORD.length;
  const h = padY * 2 + rowH * 8;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-labelledby="punchcard-title"
      focusable="false"
    >
      <title id="punchcard-title">
        A Jacquard punch card whose holes spell ROSHAN in 8-bit ASCII
      </title>
      <rect x="1" y="1" width={w - 2} height={h - 2} rx="3" fill="var(--ivory)" />
      <path
        d={`M${w - 22} 1 L${w - 1} 22`}
        stroke="var(--ground-kajal)"
        strokeWidth="1"
        opacity="0.35"
      />
      {/* lacing holes along both edges */}
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i} fill="var(--ground-kajal)">
          <circle cx={22} cy={padY + 8 + i * ((h - padY * 2 - 16) / 4)} r="4" />
          <circle cx={w - 22} cy={padY + 8 + i * ((h - padY * 2 - 16) / 4)} r="4" />
        </g>
      ))}
      {BITS.map((byte, c) =>
        [...byte].map((bit, r) => {
          const x = padX + c * colW + 7;
          const y = padY + r * rowH + 5;
          return bit === '1' ? (
            <rect
              key={`${c}-${r}`}
              x={x}
              y={y}
              width="14"
              height="12"
              rx="1"
              fill="var(--ground-kajal)"
            />
          ) : (
            <rect
              key={`${c}-${r}`}
              x={x + 5}
              y={y + 5}
              width="4"
              height="2"
              fill="var(--ground-kajal)"
              opacity="0.18"
            />
          );
        }),
      )}
      {[...WORD].map((ch, c) => (
        <text
          key={ch + c}
          x={padX + c * colW + 14}
          y={h - 12}
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="10"
          fill="var(--ground-kajal)"
          opacity="0.55"
          aria-hidden="true"
        >
          {ch}
        </text>
      ))}
    </svg>
  );
}
