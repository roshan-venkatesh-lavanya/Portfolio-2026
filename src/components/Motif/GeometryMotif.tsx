import type { MotifGeometry } from './geometry';
import { MotifSvg, type MotifProps } from './MotifSvg';

/** Renders a MotifGeometry with the library's shared line rules. */
export function GeometryMotif({ geometry, ...props }: MotifProps & { geometry: MotifGeometry }) {
  return (
    <MotifSvg viewBox={geometry.viewBox} {...props}>
      {geometry.fills?.length ? (
        <g className="motif-fill">
          {geometry.fills.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      ) : null}
      {geometry.strokes.map((d, i) => (
        <path key={i} d={d} pathLength={1} />
      ))}
      {geometry.dots?.map(([cx, cy, r], i) => (
        <circle key={`d${i}`} cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
      ))}
    </MotifSvg>
  );
}
