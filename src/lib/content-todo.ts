import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { todos, type TodoId } from '../../content/todos.ts';

const ROOT = new URL('../../', import.meta.url).pathname;
const SCAN = ['content', 'app', 'src'];
const USE =
  /\{\{([A-Z0-9_]+)\}\}|id="([A-Z0-9_]+)"|todo: '([A-Z0-9_]+)'|mediaTodo: '([A-Z0-9_]+)'|Todo: '([A-Z0-9_]+)'/g;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return walk(p);
    return /\.(ts|tsx|mdx)$/.test(name) ? [p] : [];
  });
}

/** Map of placeholder id to the files that use it. */
export function placeholderUsage(): Map<string, Set<string>> {
  const usage = new Map<string, Set<string>>();
  for (const base of SCAN) {
    for (const file of walk(join(ROOT, base))) {
      if (file.endsWith('content/todos.ts') || file.includes('content-todo')) continue;
      const text = readFileSync(file, 'utf8');
      for (const m of text.matchAll(USE)) {
        const id = m.slice(1).find(Boolean)!;
        if (!usage.has(id)) usage.set(id, new Set());
        usage.get(id)!.add(relative(ROOT, file));
      }
    }
  }
  return usage;
}

export function renderContentTodo(): string {
  const usage = placeholderUsage();
  const ids = Object.keys(todos) as TodoId[];
  const lines = [
    '# Content still waiting on Roshan',
    '',
    'Generated from `content/todos.ts` by `pnpm content:todo`. Do not edit by hand.',
    'Launch (Phase 8) requires this list to be empty.',
    '',
    `Open items: ${ids.length}`,
    '',
    '| Placeholder | What is needed | Shown on the site | Used in |',
    '| --- | --- | --- | --- |',
  ];
  for (const id of ids) {
    const t = todos[id];
    const provisional = 'provisional' in t ? ` Provisional value shown: ${t.provisional}.` : '';
    const files = [...(usage.get(id) ?? [])].sort().join(', ') || 'tracked only';
    lines.push(
      `| \`{{${id}}}\` | ${t.note}${provisional} | ${t.visible ? 'Yes, as a TODO-CONFIRM mark' : 'No'} | ${files} |`,
    );
  }
  return lines.join('\n') + '\n';
}
