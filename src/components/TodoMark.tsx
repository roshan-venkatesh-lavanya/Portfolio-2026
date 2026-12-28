import { todos, type TodoId } from '@/content/todos';
import styles from './TodoMark.module.css';

/** Inline, visible TODO-CONFIRM placeholder. */
export function TodoMark({ id, hideValue }: { id: TodoId; hideValue?: boolean }) {
  const item = todos[id];
  const provisional = 'provisional' in item ? item.provisional : undefined;
  return (
    <span className={styles.inline} data-todo={id}>
      {provisional && !hideValue ? <span className={styles.value}>{provisional}</span> : null}
      <span className={styles.tag}>TODO-CONFIRM</span>
      <span className={styles.label}>{item.label}</span>
    </span>
  );
}

/** Block-level placeholder for missing paragraphs or media. */
export function TodoBlock({ id }: { id: TodoId }) {
  const item = todos[id];
  return (
    <p className={styles.block} data-todo={id}>
      <span className={styles.tag}>TODO-CONFIRM</span>
      <span className={styles.label}>{item.label}</span>
    </p>
  );
}
