/**
 * Every placeholder still waiting on Roshan. Copy refers to these as double-brace NAME.
 * `provisional` is shown beside the TODO-CONFIRM mark when the requirements
 * document supplies a value that still needs confirming.
 *
 * CONTENT_TODO.md is generated from this file with `pnpm content:todo`.
 */
export interface TodoItem {
  label: string;
  note: string;
  provisional?: string;
  /** Rendered on the page as a visible mark. False for items only tracked in CONTENT_TODO.md. */
  visible: boolean;
}

export const todos = {
  DOMAIN: {
    label: 'Domain',
    note: 'Production domain for canonical URLs, sitemap and OG images. Previews use the Vercel URL.',
    visible: false,
  },
  RESUME_PDF: {
    label: 'Résumé PDF',
    note: 'Need a public résumé PDF without the phone number. Both uploaded résumés print the phone number, which the site must never show.',
    visible: true,
  },
  AVAILABILITY: {
    label: 'Availability',
    note: 'What Roshan is looking for, e.g. full-time ML engineering roles from June 2027.',
    visible: true,
  },
  SPARKS_DATES: {
    label: 'Dates',
    note: 'The Sparks Foundation internship dates. Neither résumé lists them.',
    visible: true,
  },
  DEGREE_NAME: {
    label: 'Degree name',
    note: 'The two résumés disagree: “M.S. Computer Science” or “Master of Science in Computer and Information Science”.',
    visible: true,
  },
  CURRENTLY_LEARNING: {
    label: 'Currently learning',
    note: 'One line on what Roshan is learning now.',
    visible: true,
  },
  LENDBUZZ_FP_FIGURE: {
    label: 'figure',
    provisional: '30%',
    note: 'Confirm the 30% false-positive cut belongs to Lendbuzz. The full-time résumé attributes a ~30% cut to Network Traffic Detection instead.',
    visible: true,
  },
  LENDBUZZ_DISCLOSURE: {
    label: 'Public naming',
    note: 'May the site name the voice agent, the contact-centre platform, the LLM vendor and the call volumes listed in the requirements document? Until confirmed, generic wording is shown.',
    visible: true,
  },
  NETWORK_DATASET: {
    label: 'Dataset and model setup',
    note: 'KDD Cup ’99 with 4.9M records and a hybrid KNN-SVM, or NSL-KDD with separate KNN and SVM models. The two résumés disagree.',
    visible: true,
  },
  ATYPICAL_MEASUREMENT: {
    label: 'how this was measured',
    provisional: '35%',
    note: 'How the 35% improvement in task completion was measured.',
    visible: true,
  },
  FLAGSHIP_CHOICE: {
    label: 'Flagship',
    note: 'A-CRADDLE (current) or the Lendbuzz pipeline.',
    visible: false,
  },
  ABOUT_APPROVAL: {
    label: 'About copy',
    note: 'The About paragraph is the draft from the requirements document and needs Roshan’s approval.',
    visible: false,
  },
  PORTRAIT: {
    label: 'Portrait',
    note: 'One or two portrait photos for the About jharokha frame.',
    visible: true,
  },
  MEDIA_A_CRADDLE: { label: 'A-CRADDLE photos', note: 'Photos of the device.', visible: true },
  MEDIA_ATYPICAL: {
    label: 'Atypical demo',
    note: 'Video of at most 8 s, muted, at most 1.5 MB, plus a poster frame.',
    visible: true,
  },
  MEDIA_KAMBAZ: { label: 'Kambaz screenshots', note: 'Screenshots of the portal.', visible: true },
  MEDIA_NETWORK: {
    label: 'Confusion matrix numbers',
    note: 'The confusion-matrix counts, to draw the chart as SVG.',
    visible: true,
  },
  MEDIA_AWS: {
    label: 'Architecture details',
    note: 'Enough detail to draw the AWS architecture diagram as SVG.',
    visible: true,
  },
  MEDIA_EARPHONE: {
    label: 'Earphone display photo',
    note: 'Photo or short video of the clip-on display.',
    visible: true,
  },
  MEDIA_MOVIE_EXPLORER: {
    label: 'Movie Explorer screenshots',
    note: 'Dashboard screenshots.',
    visible: true,
  },
  REPO_LINKS: {
    label: 'Repository link',
    note: 'Public repository URLs for each project, or confirmation that a project has none.',
    visible: true,
  },
  DEMO_LINKS: {
    label: 'Demo link',
    note: 'Live demo URLs where they exist.',
    visible: true,
  },
  CASE_PROBLEM: {
    label: 'Problem statement',
    note: 'The problem each case study solves. Not in the requirements document or the résumés.',
    visible: true,
  },
  CASE_ROLE: {
    label: 'My role',
    note: 'Solo or team project, and what Roshan owned.',
    visible: true,
  },
  CASE_FAILURE: {
    label: 'Failure story',
    note: 'Why it failed and what fixed it: the error-analysis story for each case study.',
    visible: true,
  },
} as const satisfies Record<string, TodoItem>;

export type TodoId = keyof typeof todos;

export function isTodoId(id: string): id is TodoId {
  return Object.hasOwn(todos, id);
}
