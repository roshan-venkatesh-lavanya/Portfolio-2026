import type { Rich } from './types';

export interface Role {
  id: string;
  title: string;
  org: string;
  location: string;
  dates: Rich;
  bullets: Rich[];
  /** A visible note about pending disclosure, shown under the role heading. */
  notice?: Rich;
}

/**
 * Lendbuzz is described generically until LENDBUZZ_DISCLOSURE is resolved.
 * The repository is public, so the detailed wording (product, platform, vendor
 * and call volumes) is deliberately not stored here. Once approved, replace
 * these bullets with the detailed ones from the requirements document.
 */
export const LENDBUZZ_DISCLOSURE_APPROVED = false;

const lendbuzzBullets: Rich[] = [
  'Built a production Python pipeline that uses an LLM to evaluate customer calls in batches and sort failures into 6 categories, so quality could be measured rather than guessed.',
  'Ran error analysis (confusion matrices, false-positive review) to find why calls were misjudged, contributing to a {{LENDBUZZ_FP_FIGURE}} cut in false positives.',
  'Ran prompt engineering experiments to improve the reliability and consistency of an LLM-based voice agent.',
  'Integrated a contact-centre API with async processing for throughput, and validated every record with Pydantic schemas.',
  'Wrote pytest suites that check results against defined criteria; prepared Snowflake-ready ETL; worked with Kafka, Kubernetes and AWS.',
];

export const roles: Role[] = [
  {
    id: 'lendbuzz',
    title: 'Machine Learning Engineer Intern / Co-op',
    org: 'Lendbuzz',
    location: 'Boston, MA',
    dates: 'May 2026 – Dec 2026',
    bullets: lendbuzzBullets,
    ...(LENDBUZZ_DISCLOSURE_APPROVED ? {} : { notice: '{{LENDBUZZ_DISCLOSURE}}' }),
  },
  {
    id: 'pantech',
    title: 'AI Intern',
    org: 'Pantech Solutions',
    location: 'Chennai, India',
    dates: 'May 2024 – Jun 2024',
    bullets: [
      'Worked with pre-trained ML/DL models and reinforcement learning frameworks (OpenCV, TensorFlow, PyTorch, scikit-learn).',
      'Explored AWS generative AI services and foundation models for industrial automation.',
      'Documented implementation steps and test observations for reproducibility.',
    ],
  },
  {
    id: 'sparks',
    title: 'Web Development Intern',
    org: 'The Sparks Foundation',
    location: 'Singapore (remote)',
    dates: '{{SPARKS_DATES}}',
    bullets: [
      'Designed a responsive payment gateway web app with automated email receipts and secure transactions.',
      'Built with HTML5, CSS3, Bootstrap and JavaScript, tested for cross-platform compatibility.',
    ],
  },
];
