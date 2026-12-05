export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    skills: ['JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    id: 'engineering',
    title: 'Engineering',
    skills: ['SolidWorks', '3D modelling', 'Technical drawing'],
  },
  {
    id: 'other',
    title: 'Other',
    skills: [
      'Technical documentation',
      'Research',
      'AI-assisted workflows',
      'Teaching and tutoring',
    ],
  },
];
