import { writeFileSync } from 'node:fs';
import { renderContentTodo } from '../src/lib/content-todo.ts';

writeFileSync(new URL('../CONTENT_TODO.md', import.meta.url), renderContentTodo());
console.log('Wrote CONTENT_TODO.md');
