export interface ExpertiseArea {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: 'code' | 'cube' | 'fileText' | 'users';
}

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: 'software',
    title: 'Software Development',
    description:
      'Building and refining digital interfaces and application logic with a focus on clarity, responsiveness, and maintainable structure.',
    items: [
      'Frontend development',
      'Responsive web development',
      'React and TypeScript',
      'JavaScript',
      'Python',
      'SQL',
      'Web application development',
    ],
    icon: 'code',
  },
  {
    id: 'engineering-design',
    title: 'Engineering Design',
    description:
      'Exploring mechanical modelling and documentation workflows that turn engineering ideas into clear digital representations.',
    items: [
      'SolidWorks modelling',
      '3D part modelling',
      'Assemblies',
      'Technical drawings',
      'Dimensioning and annotations',
      'Engineering design exploration',
    ],
    icon: 'cube',
  },
  {
    id: 'research',
    title: 'Research and Technical Documentation',
    description:
      'Organising technical information into structured reports, presentations, and documentation that support clear communication.',
    items: [
      'Technical research',
      'Engineering documentation',
      'Report preparation',
      'Typesetting and formatting',
      'Technical presentations',
    ],
    icon: 'fileText',
  },
  {
    id: 'teaching',
    title: 'Teaching and Knowledge Sharing',
    description:
      'Helping others understand technical and academic concepts through patient explanation and structured guidance.',
    items: [
      'Mathematics and Physics tutoring',
      'Programming instruction',
      'HTML, CSS, and JavaScript instruction',
      'Technical knowledge sharing',
    ],
    icon: 'users',
  },
];
