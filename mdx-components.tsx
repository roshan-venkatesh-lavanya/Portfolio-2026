import type { MDXComponents } from 'mdx/types';
import { Links, Media, Results, Stack, Todo } from '@/src/components/case/CaseParts';

const components: MDXComponents = { Todo, Stack, Results, Links, Media };

export function useMDXComponents(): MDXComponents {
  return components;
}
