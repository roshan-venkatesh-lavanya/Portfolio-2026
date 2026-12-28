/**
 * Shared content types. Copy strings may contain double-brace NAME placeholders; each
 * NAME must exist in content/todos.ts. The <Rich> component renders them as
 * visible TODO-CONFIRM marks.
 */
export type Rich = string;

export type Href = string;

export interface Metric {
  value: Rich;
  label: string;
}

export interface LinkSet {
  caseStudy?: Href;
  repo?: Href | { todo: string };
  demo?: Href | { todo: string };
}

export type IkatMotif = 'diamond' | 'flame' | 'chevron' | 'lozenge';

export type ColorTokenName =
  | 'ground-muslin'
  | 'ground-muslin-deep'
  | 'ground-kajal'
  | 'ground-pichwai'
  | 'ground-mughal'
  | 'silk-maroon'
  | 'zari-gold'
  | 'zari-antique'
  | 'gold-tissue'
  | 'madder-red'
  | 'indigo'
  | 'ikat-indigo'
  | 'haldi'
  | 'rani-pink'
  | 'peacock-teal'
  | 'paithani-orange'
  | 'paithani-green'
  | 'leaf-sage'
  | 'terracotta-line'
  | 'jute'
  | 'ink'
  | 'ivory';
