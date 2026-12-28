import type { Rich } from './types';

export interface Achievement {
  id: string;
  title: Rich;
  metric?: string;
  detail?: Rich;
}

// Descriptions marked "résumé" come from Roshan's full-time résumé, added at Roshan's request.
export const achievements: Achievement[] = [
  {
    id: 'ethereum',
    metric: 'Top 10 of 3,400+',
    title: 'Agentic Ethereum Hackathon',
    detail:
      'Top 10 of 3,400+ participants. Built an AI-powered platform with milestone tracking and decision-support workflows.',
  },
  {
    id: 'jhu',
    title: 'Johns Hopkins Hackathon 2026',
    detail: 'Judge and mentor to student teams.',
  },
  {
    id: 'nlp',
    title: 'Natural Language Processing certification',
    // résumé
    detail:
      'Text preprocessing, sentiment analysis, sequence models and transformer-based analysis.',
  },
  {
    id: 'aws',
    title: 'AWS Generative AI on Cloud training',
    // résumé
    detail: 'GenAI foundations, the ML lifecycle and cloud-based inference workflows.',
  },
  {
    id: 'deloitte',
    title: 'Deloitte Data Analytics job simulation',
    // résumé
    detail:
      'A simulation: business case analysis using Tableau dashboards and Excel modelling for KPI-driven insights.',
  },
];
