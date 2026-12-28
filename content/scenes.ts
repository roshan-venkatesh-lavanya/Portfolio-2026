import type { ColorTokenName } from './types';

export type SceneId =
  | 'loom'
  | 'hero'
  | 'about'
  | 'skills'
  | 'flagship'
  | 'work'
  | 'experience'
  | 'achievements'
  | 'education'
  | 'lab'
  | 'contact';

export interface SceneMeta {
  id: SceneId;
  number: string;
  /** Short name used on the progress thread, the menu and the final saree bands. */
  label: string;
  textile: string;
  ground: ColorTokenName;
  tone: 'light' | 'dark';
  pin: { desktop: number; mobile: number };
  /** Anchor visitors can link to. Scene 4a shares #work with the gallery's thread knot. */
  anchor: string;
}

export const scenes: SceneMeta[] = [
  {
    id: 'loom',
    number: '0',
    label: 'Prologue',
    textile: 'Jacquard punch card',
    ground: 'ground-kajal',
    tone: 'dark',
    pin: { desktop: 150, mobile: 100 },
    anchor: 'loom',
  },
  {
    id: 'hero',
    number: '1',
    label: 'Hero',
    textile: 'Kanchipuram silk',
    ground: 'silk-maroon',
    tone: 'dark',
    pin: { desktop: 250, mobile: 150 },
    anchor: 'hero',
  },
  {
    id: 'about',
    number: '2',
    label: 'About',
    textile: 'Kalamkari over Pashmina',
    ground: 'ground-muslin',
    tone: 'light',
    pin: { desktop: 0, mobile: 0 },
    anchor: 'about',
  },
  {
    id: 'skills',
    number: '3',
    label: 'Skills',
    textile: 'Madras checks',
    ground: 'ground-kajal',
    tone: 'dark',
    pin: { desktop: 200, mobile: 120 },
    anchor: 'skills',
  },
  {
    id: 'flagship',
    number: '4a',
    label: 'Flagship',
    textile: 'Patan Patola',
    ground: 'ground-mughal',
    tone: 'dark',
    pin: { desktop: 200, mobile: 120 },
    anchor: 'work',
  },
  {
    id: 'work',
    number: '4b',
    label: 'Projects',
    textile: 'Ikat',
    ground: 'ikat-indigo',
    tone: 'dark',
    pin: { desktop: 400, mobile: 0 },
    anchor: 'projects',
  },
  {
    id: 'experience',
    number: '5',
    label: 'Experience',
    textile: 'Leheriya',
    ground: 'ground-muslin',
    tone: 'light',
    pin: { desktop: 150, mobile: 0 },
    anchor: 'experience',
  },
  {
    id: 'achievements',
    number: '6',
    label: 'Achievements',
    textile: 'Bandhani',
    ground: 'ground-mughal',
    tone: 'dark',
    pin: { desktop: 0, mobile: 0 },
    anchor: 'achievements',
  },
  {
    id: 'education',
    number: '7',
    label: 'Education and Research',
    textile: 'Jamdani',
    ground: 'ground-muslin',
    tone: 'light',
    pin: { desktop: 0, mobile: 0 },
    anchor: 'education',
  },
  {
    id: 'lab',
    number: '8',
    label: 'Lab',
    textile: 'Jute',
    ground: 'jute',
    tone: 'light',
    pin: { desktop: 0, mobile: 0 },
    anchor: 'lab',
  },
  {
    id: 'contact',
    number: '9',
    label: 'Contact',
    textile: 'Paithani',
    ground: 'silk-maroon',
    tone: 'dark',
    pin: { desktop: 200, mobile: 120 },
    anchor: 'contact',
  },
];

export const PIN_BUDGET = { desktop: 1600, mobile: 650 } as const;
