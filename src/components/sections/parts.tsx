import type { LinkSet, Metric } from '@/content/types';
import { isTodoId, todos } from '@/content/todos';
import { Rich } from '../Rich';
import { TodoMark } from '../TodoMark';
import s from './sections.module.css';

export function Chips({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul className={s.chips} aria-label={label}>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export function Metrics({ items }: { items: readonly Metric[] }) {
  if (!items.length) return null;
  return (
    <dl className={s.metrics}>
      {items.map((m) => {
        // A metric whose value is a single provisional placeholder shows the
        // provisional number at full size and a small mark beside the label.
        const only = /^\{\{([A-Z0-9_]+)\}\}$/.exec(m.value)?.[1];
        const item = only && isTodoId(only) ? todos[only] : undefined;
        const provisional = item && 'provisional' in item ? item.provisional : undefined;
        return (
          <div key={m.label} className={s.metric}>
            <dt>
              {m.label}
              {provisional && only && isTodoId(only) ? (
                <>
                  {' '}
                  <TodoMark id={only} hideValue />
                </>
              ) : null}
            </dt>
            <dd>{provisional ?? <Rich text={m.value} />}</dd>
          </div>
        );
      })}
    </dl>
  );
}

export function ProjectLinks({
  links,
  title,
  slug,
}: {
  links: LinkSet;
  title: string;
  slug: string;
}) {
  const items: React.ReactNode[] = [];
  if (links.caseStudy)
    items.push(
      <li key="cs">
        <a href={links.caseStudy} data-event="case_study_open" data-slug={slug}>
          Case study<span className="sr-only">: {title}</span>
        </a>
      </li>,
    );
  for (const [key, label] of [
    ['repo', 'Repository'],
    ['demo', 'Demo'],
  ] as const) {
    const v = links[key];
    if (!v) continue;
    if (typeof v === 'string') {
      items.push(
        <li key={key}>
          <a href={v} data-event={key === 'repo' ? 'repo_click' : undefined} data-slug={slug}>
            {label}
            <span className="sr-only">: {title}</span>
          </a>
        </li>,
      );
    } else if (isTodoId(v.todo)) {
      items.push(
        <li key={key}>
          <TodoMark id={v.todo} />
        </li>,
      );
    }
  }
  return (
    <ul className={s.textLinks} aria-label={`Links for ${title}`}>
      {items}
    </ul>
  );
}
