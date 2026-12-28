import { captionLang, type CaptionPart } from '@/content/captions';
import styles from './Caption.module.css';

function withLang(technique: string) {
  const words = Object.keys(captionLang);
  const re = new RegExp(`\\b(${words.join('|')})\\b`, 'g');
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of technique.matchAll(re)) {
    out.push(technique.slice(last, m.index));
    out.push(
      <i key={m.index} lang={captionLang[m[1]!]}>
        {m[1]}
      </i>,
    );
    last = m.index + m[0].length;
  }
  out.push(technique.slice(last));
  return out;
}

/** Textile caption: NAME · region · one-line technique, in mono uppercase. */
export function Caption({ parts }: { parts: CaptionPart[] }) {
  return (
    <p className={styles.caption} data-caption>
      {parts.map((p, i) => (
        <span key={p.name} className={styles.part}>
          {i > 0 ? <span aria-hidden="true">; </span> : null}
          <span className={styles.name}>{p.name}</span>
          <span aria-hidden="true"> · </span>
          <span className="sr-only">, </span>
          {p.region}
          <span aria-hidden="true"> · </span>
          <span className="sr-only">: </span>
          {withLang(p.technique)}
        </span>
      ))}
    </p>
  );
}
