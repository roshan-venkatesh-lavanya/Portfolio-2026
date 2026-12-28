// Draft from the requirements document; awaiting approval (ABOUT_APPROVAL).
export const about = {
  copy: [
    'I want the real reason a system behaves the way it does. At Lendbuzz, that meant building an LLM evaluation pipeline for thousands of customer calls and running error analysis until we understood why calls were misjudged. On my own projects, it has meant tracing a fault across code, connection and hardware to find the layer that failed. I’m finishing an MS in Computer Science at Northeastern (May 2027) after a B.Tech at VIT. The textiles on this site are my way of saying that structure and craft are the same discipline: every pattern is a program.',
  ],
  quickFacts: [
    'Boston, MA',
    'MS CS at Northeastern, May 2027',
    'B.Tech CSE at VIT, 2020–2024',
    'Focus: LLM evaluation, ML systems, error analysis',
  ],
  leadership: 'Cultural secretary at school and member of the undergraduate tech committee.',
  panels: [
    { id: 'vit', place: 'VIT', detail: 'B.Tech, 2020–2024' },
    { id: 'lendbuzz', place: 'Lendbuzz', detail: 'Shipping ML in production' },
    { id: 'northeastern', place: 'Northeastern', detail: 'MS, May 2027' },
  ],
  portraitTodo: 'PORTRAIT',
} as const;
