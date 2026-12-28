import type { ColorTokenName, Href } from './types';

export type ThreadId = 'languages' | 'ml' | 'evaluation' | 'systems' | 'data' | 'fullstack';

export interface Thread {
  id: ThreadId;
  label: string;
  color: ColorTokenName;
  skills: string[];
  provenBy: string;
}

export const threads: Thread[] = [
  {
    id: 'languages',
    label: 'Languages',
    color: 'madder-red',
    skills: ['Python', 'C/C++', 'Java', 'JavaScript/TypeScript', 'SQL', 'R'],
    provenBy: 'All projects',
  },
  {
    id: 'ml',
    label: 'ML and AI',
    color: 'indigo',
    skills: [
      'PyTorch',
      'TensorFlow',
      'scikit-learn',
      'LLM pipelines (Gemini, OpenAI API)',
      'RAG',
      'LangChain',
      'LangGraph',
      'Hugging Face',
      'NLP',
      'OpenCV',
      'Mediapipe',
    ],
    provenBy: 'A-CRADDLE, Atypical, UsAndThem',
  },
  {
    id: 'evaluation',
    label: 'Evaluation and testing',
    color: 'haldi',
    skills: [
      'Error analysis',
      'Evaluation design',
      'Confusion matrices',
      'False-positive review',
      'pytest',
      'Pydantic validation',
      'Unit, integration and end-to-end tests',
    ],
    provenBy: 'Lendbuzz, Network Traffic Detection',
  },
  {
    id: 'systems',
    label: 'Systems and cloud',
    color: 'peacock-teal',
    skills: [
      'AWS (EC2, S3, Auto Scaling, ALB)',
      'Docker',
      'Kubernetes',
      'Kafka',
      'GitHub Actions CI/CD',
      'REST APIs',
      'Async processing',
    ],
    provenBy: 'AWS CI/CD, Lendbuzz',
  },
  {
    id: 'data',
    label: 'Data',
    color: 'rani-pink',
    skills: [
      'Snowflake',
      'MySQL',
      'SQLite',
      'MongoDB',
      'Pandas',
      'NumPy',
      'ETL',
      'Star schemas',
      'Plotly Dash',
      'Tableau',
    ],
    provenBy: 'Data Warehouse, Movie Explorer',
  },
  {
    id: 'fullstack',
    label: 'Full-stack',
    color: 'paithani-green',
    skills: [
      'React',
      'Redux Toolkit',
      'Next.js',
      'Node.js',
      'Express',
      'FastAPI',
      'JWT auth',
      'WebSockets',
    ],
    provenBy: 'Kambaz',
  },
];

export interface Crossing {
  a: ThreadId;
  b: ThreadId;
  proof: { label: string; href: Href }[];
}

export const crossings: Crossing[] = [
  {
    a: 'evaluation',
    b: 'ml',
    proof: [
      { label: 'Lendbuzz LLM evaluation pipeline', href: '#experience' },
      { label: 'UsAndThem', href: '#education' },
    ],
  },
  { a: 'ml', b: 'systems', proof: [{ label: 'A-CRADDLE', href: '/work/a-craddle' }] },
  {
    a: 'data',
    b: 'ml',
    proof: [{ label: 'Network Traffic Detection', href: '/work/network-traffic' }],
  },
  {
    a: 'evaluation',
    b: 'systems',
    proof: [
      {
        label: 'AWS Deployment and CI/CD (automated tests in the pipeline)',
        href: '/work/aws-cicd',
      },
    ],
  },
  { a: 'data', b: 'systems', proof: [{ label: 'CS 5200 Data Warehouse', href: '#lab' }] },
  { a: 'data', b: 'fullstack', proof: [{ label: 'Kambaz', href: '/work/kambaz' }] },
  {
    a: 'languages',
    b: 'systems',
    proof: [{ label: 'Clip-on Earphone Display (C/C++, Arduino)', href: '#lab' }],
  },
];

export function threadById(id: ThreadId): Thread {
  const t = threads.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown thread ${id}`);
  return t;
}
