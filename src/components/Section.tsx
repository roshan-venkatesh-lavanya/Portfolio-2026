import { captions } from '@/content/captions';
import { scenes, type SceneId } from '@/content/scenes';
import { BorderBand } from './BorderBand/BorderBand';
import { sceneBands } from './BorderBand/sceneBands';
import { Caption } from './Caption';
import { TextileHeader } from './TextileHeader';
import styles from './Section.module.css';

interface SectionProps {
  scene: SceneId;
  /** Rendered as the section's h2. Omit when the content supplies its own heading via labelledBy. */
  title?: React.ReactNode;
  /** id of a heading inside children that names the section (used by the hero's h1). */
  labelledBy?: string;
  /** Accessible name for sections without a visible heading. */
  ariaLabel?: string;
  /** Visually hide the h2 when the scene has a more prominent heading of its own. */
  hideTitle?: boolean;
  headerSlot?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** 'after' places the textile header below the content (the hero leads with the name). */
  headerPosition?: 'before' | 'after';
}

/** One textile chapter in Quick View: static header, caption, heading, content. */
export function Section({
  scene,
  title,
  labelledBy,
  ariaLabel,
  hideTitle,
  headerSlot,
  children,
  className,
  headerPosition = 'before',
}: SectionProps) {
  const meta = scenes.find((s) => s.id === scene);
  if (!meta) throw new Error(`Unknown scene ${scene}`);
  const headingId = `${scene}-title`;
  const edge = sceneBands[scene];
  const bands = edge ? (
    <div
      className={edge.position === 'top' ? styles.bandsTop : styles.bandsBottom}
      data-bands={edge.position}
    >
      {edge.bands.map((b, i) => (
        <BorderBand key={i} {...b} />
      ))}
    </div>
  ) : null;
  const header = (
    <div className={`${styles.header} ${headerPosition === 'after' ? styles.headerAfter : ''}`}>
      {headerSlot ?? <TextileHeader scene={scene} />}
      {captions[scene] ? <Caption parts={captions[scene]} /> : null}
    </div>
  );
  return (
    <section
      id={meta.anchor}
      aria-labelledby={title ? headingId : labelledBy}
      aria-label={!title && !labelledBy ? ariaLabel : undefined}
      data-scene={scene}
      data-tone={meta.tone}
      className={`${styles.section} ${className ?? ''}`}
      style={{ '--ground': `var(--${meta.ground})` } as React.CSSProperties}
    >
      {edge?.position === 'top' ? bands : null}
      <div className={styles.inner}>
        {headerPosition === 'before' ? header : null}
        {title ? (
          <h2 id={headingId} className={hideTitle ? 'sr-only' : styles.title}>
            {title}
          </h2>
        ) : null}
        {children}
        {headerPosition === 'after' ? header : null}
      </div>
      {edge?.position === 'bottom' ? bands : null}
    </section>
  );
}
