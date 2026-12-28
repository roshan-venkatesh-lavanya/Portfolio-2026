import type { Rich } from './types';

export interface School {
  id: string;
  name: string;
  unit?: string;
  location: string;
  dates: string;
  degree: Rich;
  coursework: string[];
}

export const schools: School[] = [
  {
    id: 'northeastern',
    name: 'Northeastern University',
    unit: 'Khoury College of Computer Sciences',
    location: 'Boston, MA',
    dates: 'Jan 2025 – May 2027',
    degree: '{{DEGREE_NAME}}',
    coursework: [
      'Database Management',
      'Information Visualization',
      'Web Development',
      'Algorithms',
      'Natural Language Processing',
      'Cybersecurity',
      'Program Design Paradigm',
    ],
  },
  {
    id: 'vit',
    name: 'Vellore Institute of Technology',
    location: 'Chennai, India',
    dates: '2020 – 2024',
    degree: 'B.Tech. Computer Science and Engineering',
    coursework: [
      'Data Structures and Algorithms',
      'Artificial Intelligence',
      'Object-Oriented Programming',
    ],
  },
];
