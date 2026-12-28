import type { ColorTokenName, IkatMotif, LinkSet, Metric, Rich } from './types';
import type { TodoId } from './todos';

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  tags: string;
  stack: string[];
  summary: Rich;
  metrics: Metric[];
  links: LinkSet;
  mediaTodo?: TodoId;
  /** Notes shown on the card that the requirements document flags for confirmation. */
  notes?: Rich[];
}

export interface FeaturedProject extends Project {
  motif: IkatMotif;
  colorway: [ColorTokenName, ColorTokenName];
}

const todoRepo = { todo: 'REPO_LINKS' } as const;
const todoDemo = { todo: 'DEMO_LINKS' } as const;

// FLAGSHIP_CHOICE: A-CRADDLE is the default from the requirements document.
export const flagship: Project & { layers: { warp: string; weft: string } } = {
  slug: 'a-craddle',
  title: 'A-CRADDLE',
  subtitle: 'Smart Infant Monitoring System',
  tags: 'IoT, Raspberry Pi, Python, ML',
  stack: ['Raspberry Pi', 'DHT22 sensors', 'Python', 'Random Forest', 'Kalman filter', 'Twilio'],
  summary:
    'DHT22 sensors on a Raspberry Pi with a Random Forest model predicting asthma risk, Kalman filtering for sensor fusion, and Twilio SMS alerts.',
  metrics: [
    { value: '92%', label: 'asthma-risk prediction accuracy' },
    { value: '4.2 → 2.5 min', label: 'alert response time' },
  ],
  layers: {
    warp: 'Hardware: sensors, Kalman filter',
    weft: 'ML: Random Forest risk model',
  },
  links: { caseStudy: '/work/a-craddle', repo: todoRepo, demo: todoDemo },
  mediaTodo: 'MEDIA_A_CRADDLE',
};

export const featured: FeaturedProject[] = [
  {
    slug: 'network-traffic',
    title: 'Abnormal Network Traffic and Threat Detection',
    tags: 'Python, R, scikit-learn, KNN, SVM',
    stack: ['Python', 'R', 'scikit-learn', 'KNN', 'SVM', 'StandardScaler'],
    summary:
      'Classifies network traffic as normal or malicious. Preprocessing (StandardScaler, encoding) cut training time by 40% and false positives from 12% to 8.4%.',
    metrics: [
      { value: '95.9%', label: 'accuracy' },
      { value: '94.5%', label: 'F1 score' },
      { value: '12% → 8.4%', label: 'false-positive rate' },
    ],
    notes: ['{{NETWORK_DATASET}}'],
    links: { caseStudy: '/work/network-traffic', repo: todoRepo },
    mediaTodo: 'MEDIA_NETWORK',
    motif: 'diamond',
    colorway: ['madder-red', 'ivory'],
  },
  {
    slug: 'atypical',
    title: 'Atypical: A Virtual Space for ADHD Users',
    tags: 'Python, OpenCV, Mediapipe',
    stack: ['Python', 'OpenCV', 'Mediapipe'],
    summary:
      'Gesture recognition at 92% accuracy, 30 FPS and 45 ms latency. Cognitive training modules improved task completion by {{ATYPICAL_MEASUREMENT}}.',
    metrics: [
      { value: '92%', label: 'gesture recognition accuracy' },
      { value: '30 FPS', label: 'at 45 ms latency' },
      { value: '{{ATYPICAL_MEASUREMENT}}', label: 'better task completion' },
    ],
    links: { caseStudy: '/work/atypical', repo: todoRepo, demo: todoDemo },
    mediaTodo: 'MEDIA_ATYPICAL',
    motif: 'flame',
    colorway: ['haldi', 'rani-pink'],
  },
  {
    slug: 'kambaz',
    title: 'Kambaz: Full-Stack Academic Portal',
    tags: 'MongoDB, Express, React, Node, Redux Toolkit, JWT',
    stack: ['MongoDB', 'Express', 'React', 'Node', 'Redux Toolkit', 'JWT'],
    summary:
      'Role-based access control, API responses under 200 ms, and JWT with refresh tokens that reduced errors by 45%, across 18+ React components.',
    metrics: [
      { value: '< 200 ms', label: 'API responses' },
      { value: '45%', label: 'fewer errors with refresh tokens' },
      { value: '18+', label: 'React components' },
    ],
    links: { caseStudy: '/work/kambaz', repo: todoRepo, demo: todoDemo },
    mediaTodo: 'MEDIA_KAMBAZ',
    motif: 'chevron',
    colorway: ['paithani-green', 'ivory'],
  },
  {
    slug: 'aws-cicd',
    title: 'AWS Deployment and CI/CD',
    tags: 'EC2, S3, Auto Scaling, ALB, Docker, GitHub Actions',
    stack: ['EC2', 'S3', 'Auto Scaling', 'ALB', 'Docker', 'GitHub Actions'],
    summary:
      '99.8% uptime handling 1,000 requests/min spikes. Deployment time cut from 25 to 8 minutes with zero-downtime releases and automated unit, integration and deployment tests.',
    metrics: [
      { value: '99.8%', label: 'uptime' },
      { value: '1,000/min', label: 'request spikes handled' },
      { value: '25 → 8 min', label: 'deployment time' },
    ],
    links: { caseStudy: '/work/aws-cicd', repo: todoRepo },
    mediaTodo: 'MEDIA_AWS',
    motif: 'lozenge',
    colorway: ['peacock-teal', 'haldi'],
  },
];

export const research: Project = {
  slug: 'usandthem',
  title: 'UsAndThem',
  subtitle: 'In-group/Out-group Bias in Congressional Tweets',
  tags: 'Python, Gemini, NLP',
  stack: ['Python', 'Gemini', 'NLP'],
  summary:
    'Predicts in-group/out-group relations and emotions with LLM prompts and evaluates the predictions against labels.',
  metrics: [],
  links: { repo: todoRepo },
};

export const lab: Project[] = [
  {
    slug: 'earphone-display',
    title: 'Clip-on Earphone Display',
    tags: 'C/C++, Arduino, Spotify API',
    stack: ['C/C++', 'Arduino', 'Spotify API'],
    summary:
      'A circular display on a Panasonic earphone showing the current Spotify track; debugged across software, connection and hardware to isolate the failing layer. Hobby-level hardware.',
    metrics: [],
    links: { repo: todoRepo },
    mediaTodo: 'MEDIA_EARPHONE',
  },
  {
    slug: 'data-warehouse',
    title: 'CS 5200 Data Warehouse (SportsTV Germany)',
    tags: 'SQLite, MySQL, ETL',
    stack: ['SQLite', 'MySQL', 'ETL'],
    summary:
      'Star schema and an ETL pipeline from SQLite/CSV into a cloud MySQL warehouse, with optimised batch inserts.',
    metrics: [],
    links: { repo: todoRepo },
  },
  {
    slug: 'movie-explorer',
    title: 'Inclusive Neurodivergent Movie Explorer',
    tags: 'Python, Pandas, Plotly Dash',
    stack: ['Python', 'Pandas', 'Plotly Dash'],
    summary:
      'Merged MovieLens and NRC-VAD data; interactive dashboards with filters, comparative charts and radial network views; simplified and detailed modes for accessibility.',
    metrics: [],
    links: { repo: todoRepo },
    mediaTodo: 'MEDIA_MOVIE_EXPLORER',
  },
];

export const currentlyLearning: Rich = '{{CURRENTLY_LEARNING}}';

export const caseStudySlugs = [
  'a-craddle',
  'network-traffic',
  'atypical',
  'kambaz',
  'aws-cicd',
] as const;
export type CaseStudySlug = (typeof caseStudySlugs)[number];

export function projectBySlug(slug: string): Project | undefined {
  return [flagship, ...featured, research, ...lab].find((p) => p.slug === slug);
}
