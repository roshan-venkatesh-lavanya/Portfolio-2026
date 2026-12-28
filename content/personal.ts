/**
 * Beyond work: things Roshan loves, in Roshan's own words, one
 * charm each. Every line restates what Roshan said; nothing here is invented.
 * Copy pending Roshan's review (DECISIONS.md, item 63).
 */
export type CharmId =
  'painting' | 'palette' | 'coffee' | 'travel' | 'architecture' | 'fashion' | 'dog';

export interface PersonalCharm {
  id: CharmId;
  /** Accessible name of the charm button. */
  label: string;
  /** Shown on hover, focus or tap. */
  note: string;
}

export const personal: PersonalCharm[] = [
  { id: 'painting', label: 'Painting', note: 'I paint and make art.' },
  {
    id: 'palette',
    label: 'Colour and design',
    note: 'I love coordinating colour palettes and design.',
  },
  { id: 'coffee', label: 'Coffee', note: 'Coffee lover.' },
  { id: 'travel', label: 'Travel', note: 'I love to travel.' },
  { id: 'architecture', label: 'Architecture', note: 'Architectural design fascinates me.' },
  { id: 'fashion', label: 'Fashion', note: 'Fashion is one of my loves.' },
  { id: 'dog', label: 'Dogs', note: 'Dog person.' },
];
