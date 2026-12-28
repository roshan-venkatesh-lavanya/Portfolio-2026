/**
 * Placeholder emblem until the original Annapakshi line art lands in Phase 2:
 * a simple stepped swan silhouette suggestion drawn with a single stroke.
 */
export function Emblem({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        d="M6 22c2-6 8-8 13-6 2-3 1-7-2-8 4-1 7 2 7 6 0 3-2 5-4 6 3 1 5 3 6 6H6Z"
        fill="none"
        stroke="var(--zari-gold)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="10" r="1" fill="var(--zari-gold)" />
    </svg>
  );
}
