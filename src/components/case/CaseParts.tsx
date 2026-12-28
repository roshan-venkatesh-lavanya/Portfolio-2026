import { Jharokha } from '../Jharokha/Jharokha';
import { projectBySlug } from '@/content/projects';
import { isTodoId } from '@/content/todos';
import { Chips, Metrics, ProjectLinks } from '../sections/parts';
import { TodoBlock } from '../TodoMark';
import s from '../sections/sections.module.css';

function need(slug: string) {
  const p = projectBySlug(slug);
  if (!p) throw new Error(`Unknown project ${slug}`);
  return p;
}

export function Todo({ id }: { id: string }) {
  if (!isTodoId(id)) throw new Error(`Unknown placeholder ${id}`);
  return <TodoBlock id={id} />;
}

export function Stack({ slug }: { slug: string }) {
  const p = need(slug);
  return (
    <>
      <h2>Stack</h2>
      <Chips items={p.stack} label="Stack" />
    </>
  );
}

export function Results({ slug }: { slug: string }) {
  const p = need(slug);
  return (
    <>
      <h2>Results</h2>
      <Metrics items={p.metrics} />
    </>
  );
}

export function Links({ slug }: { slug: string }) {
  const p = need(slug);
  const rest = { repo: p.links.repo, demo: p.links.demo };
  return (
    <>
      <h2>Links</h2>
      <ProjectLinks links={rest} title={p.title} slug={p.slug} />
    </>
  );
}

export function Media({ slug }: { slug: string }) {
  const p = need(slug);
  return (
    <>
      <h2>Media</h2>
      <Jharokha ratio={16 / 10}>
        <div className={s.framePlaceholder}>
          {p.mediaTodo ? <TodoBlock id={p.mediaTodo} /> : null}
        </div>
      </Jharokha>
    </>
  );
}
