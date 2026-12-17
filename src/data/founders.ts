export type FounderProfile = {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  accent: string;
};

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'founder-01',
    name: 'Founder 01',
    role: 'Co-Founder & Creative Lead',
    bio: 'Placeholder profile — update src/data/founders.ts with real studio founder details.',
    skills: ['Direction', '3D & Motion', 'Brand'],
    accent: '#F3A7C4',
  },
  {
    id: 'founder-02',
    name: 'Founder 02',
    role: 'Co-Founder & Technical Lead',
    bio: 'Placeholder profile — update src/data/founders.ts with real studio founder details.',
    skills: ['Frontend', 'WebGL', 'Architecture'],
    accent: '#E94F86',
  },
  {
    id: 'founder-03',
    name: 'Founder 03',
    role: 'Co-Founder & Production Lead',
    bio: 'Placeholder profile — update src/data/founders.ts with real studio founder details.',
    skills: ['Video', 'Editing', 'Sound'],
    accent: '#EBCB63',
  },
];

