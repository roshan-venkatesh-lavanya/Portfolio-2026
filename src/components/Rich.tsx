import { Fragment } from 'react';
import { isTodoId } from '@/content/todos';
import { TodoMark } from './TodoMark';

const TOKEN = /\{\{([A-Z0-9_]+)\}\}/g;

/** Renders copy that may contain double-brace NAME placeholders. Unknown names throw at build time. */
export function Rich({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const id = m[1]!;
    if (!isTodoId(id)) throw new Error(`Unknown placeholder {{${id}}}`);
    parts.push(text.slice(last, m.index));
    parts.push(<TodoMark key={`${id}-${m.index}`} id={id} />);
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
    </>
  );
}

/** Plain-text version for metadata and aria labels. */
export function richToPlain(text: string): string {
  return text.replace(TOKEN, '(to be confirmed)');
}
