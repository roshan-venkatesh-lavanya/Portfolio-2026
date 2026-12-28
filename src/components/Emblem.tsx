import { annapakshi } from './Motif/annapakshi.geometry';
import { GeometryMotif } from './Motif/GeometryMotif';

/**
 * The Annapakshi emblem: logo, nav mark and favicon source. Decorative here;
 * the link that wraps it carries the accessible name.
 */
export function Emblem({ size = 32, className }: { size?: number; className?: string }) {
  return <GeometryMotif geometry={annapakshi} size={size} stroke={1.5} className={className} />;
}
