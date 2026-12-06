export type ProjectCategory =
  | 'software'
  | 'embedded'
  | 'engineering'
  | 'robotics';

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  status: string;
  focusAreas: string[];
  technologies: string[];
  visual: 'water' | 'lpg' | 'materials' | 'cad' | 'robotics' | 'portfolio' | 'companion';
  images: { src: string; alt: string; caption: string }[];
  externalUrl?: string;
}

export const projectCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'software', label: 'Software Development' },
  { id: 'embedded', label: 'Embedded Systems' },
  { id: 'engineering', label: 'Engineering Design' },
  { id: 'robotics', label: 'Robotics' },
];

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  software: 'Software Development / Engineering Technology',
  embedded: 'Embedded Systems & Microcontroller Programming',
  engineering: 'Engineering Design & CAD',
  robotics: 'Robotics & Software Exploration',
};

export const projects: Project[] = [
  {
    id: 'water-pump',
    slug: 'smart-water-pump-automation-system',
    title: 'Smart Water Pump Automation System',
    category: 'embedded',
    description:
      'An embedded-system project exploring automated water-pump operation, water-level monitoring, and connected device monitoring. The project focuses on applying electronic control and software to improve the management of water storage and pumping systems.',
    status: 'Prototype / testing',
    focusAreas: [
      'Embedded control',
      'Microcontroller-based automation',
      'Water-level monitoring',
      'Device status monitoring',
      'Connected-device communication',
    ],
    technologies: ['Microcontroller-based automation', 'Water-level monitoring'],
    visual: 'water',
    images: [],
  },
  {
    id: 'lpg-safety',
    slug: 'smart-lpg-safety-monitoring',
    title: 'Smart LPG Gas Safety and Consumption Monitoring System',
    category: 'embedded',
    description:
      'An academic Computer Engineering project concept exploring how embedded systems and IoT technologies can support household LPG safety and consumption monitoring.',
    status: 'Academic project concept / development',
    focusAreas: [
      'Embedded sensing',
      'Gas safety monitoring',
      'Sensor-based measurement',
      'IoT communication',
      'Consumption monitoring',
    ],
    technologies: ['Embedded systems', 'IoT'],
    visual: 'lpg',
    images: [],
  },
  {
    id: 'material-selection',
    slug: 'engineering-material-selection-platform',
    title: 'AI-Powered Engineering Material Selection Platform',
    category: 'software',
    description:
      'An engineering-focused platform concept designed to assist material selection using engineering requirements, material properties, and intelligent recommendation techniques.',
    status: 'Project development',
    focusAreas: [
      'Engineering material properties',
      'Material selection criteria',
      'Multi-criteria decision-making',
      'AI-assisted recommendations',
      'Engineering data presentation',
    ],
    technologies: [],
    visual: 'materials',
    images: [
      {
        src: '/images/projects/material-selector-recommendation-code.png',
        alt: 'Python recommendation logic in the engineering material selection project.',
        caption: 'Recommendation engine development workspace',
      },
    ],
  },
  {
    id: 'solidworks-practice',
    slug: 'solidworks-modelling-practice',
    title: 'SolidWorks Modelling and Engineering Practice',
    category: 'engineering',
    description:
      'Practical engineering design experience involving 3D part modelling, mechanical assemblies, technical drawings, and engineering documentation using CAD workflows.',
    status: 'Practical learning and development',
    focusAreas: [
      '3D part modelling',
      'Mechanical assemblies',
      'Technical drawings',
      'Dimensioning and annotations',
      'Engineering visualisation',
    ],
    technologies: ['SolidWorks'],
    visual: 'cad',
    images: [
      {
        src: '/images/projects/solidworks-pcb.png',
        alt: 'SolidWorks model of a PCB with electronic components',
        caption: 'SolidWorks PCB model',
      },
      {
        src: '/images/projects/solidworks-battery-holder.png',
        alt: 'SolidWorks model of a battery holder component',
        caption: 'SolidWorks battery-holder model',
      },
    ],
  },
  {
    id: 'robotics-sdk',
    slug: 'robotics-programming-sdk-exploration',
    title: 'Robotics Programming and SDK Exploration',
    category: 'robotics',
    description:
      'Technical exploration of robotics programming using Python, robotics SDKs, Linux development environments, and communication with a physical quadruped robot.',
    status: 'Learning and technical exploration',
    focusAreas: [
      'Python programming',
      'Robotics SDK setup',
      'Linux development',
      'Robot communication',
      'Robotics experimentation',
    ],
    technologies: ['Python', 'Robotics SDKs', 'Linux'],
    visual: 'robotics',
    images: [
      {
        src: '/images/projects/unitree-go2-development-workspace.png',
        alt: 'Python development workspace for SDK-based quadruped-robot exploration.',
        caption: 'Robotics programming development workspace',
      },
    ],
  },
  {
    id: 'portfolio-website',
    slug: 'personal-portfolio-website',
    title: 'Portfolio Website Design and Development',
    category: 'software',
    description:
      'A responsive React and TypeScript portfolio that presents software, embedded systems, engineering design, and technical learning through project filters and detailed case-study pages.',
    status: 'Active development',
    focusAreas: [
      'Responsive interface design',
      'Project content architecture',
      'Accessible category filtering',
      'Theme-aware styling',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
    visual: 'portfolio',
    images: [],
  },
  {
    id: 'islamic-companion',
    slug: 'islamic-companion',
    title: 'Islamic Companion',
    category: 'software',
    description: 'A software design project shared through the supplied GitHub repository.',
    status: 'Development stage not specified',
    focusAreas: [],
    technologies: [],
    visual: 'companion',
    images: [],
    externalUrl: 'https://github.com/lloydsxt-debug/Islamic_Companion',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
