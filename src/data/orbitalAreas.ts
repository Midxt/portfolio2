export interface OrbitalArea {
  id: string;
  name: string;
  description: string;
  symbol: string;
  color: string;
  /** Decorative spacing only; it does not represent proficiency. */
  radius: number;
  inclination: [number, number, number];
  speed: number;
  phase: number;
  status: string;
  skills: string[];
  technologies: string[];
  projects: { title: string; slug: string; description: string }[];
  sectionHref: string;
  sectionLabel: string;
  exploring: boolean;
}

export const orbitalAreas: OrbitalArea[] = [
  {
    id: 'software',
    name: 'Software Engineering',
    description: 'Developing software interfaces and exploring application architecture and data systems.',
    symbol: '</>',
    color: '#4f8cff',
    radius: 2.55,
    inclination: [0.24, 0.16, 0.08],
    speed: 0.16,
    phase: 0.2,
    status: 'Practical use and development',
    skills: ['JavaScript and TypeScript', 'React interfaces', 'Application architecture', 'Data-driven project content'],
    technologies: ['JavaScript', 'TypeScript', 'Python', 'React', 'SQL'],
    projects: [
      {
        title: 'Personal Technical Portfolio',
        slug: 'personal-portfolio-website',
        description: 'A responsive portfolio with data-driven project pages and an interactive orbital identity visualization.',
      },
      {
        title: 'AI-Powered Engineering Material Selection Platform',
        slug: 'engineering-material-selection-platform',
        description: 'Software in development for engineering-property-based material selection.',
      },
    ],
    sectionHref: '/projects',
    sectionLabel: 'Explore software projects',
    exploring: false,
  },
  {
    id: 'embedded',
    name: 'Embedded Systems and IoT',
    description: 'Exploring sensors, circuits, microcontrollers, and connected-device system concepts.',
    symbol: 'MCU',
    color: '#32c7b3',
    radius: 3.05,
    inclination: [1.02, 0.4, 0.3],
    speed: -0.12,
    phase: 1.8,
    status: 'Prototype and academic concepts',
    skills: ['Circuit design contribution', 'Water-level monitoring concepts', 'Pump control', 'Gas safety monitoring concepts'],
    technologies: ['KiCad', 'Microcontroller concepts', 'IoT concepts'],
    projects: [
      {
        title: 'Smart Water Pump',
        slug: 'smart-water-pump',
        description: 'A prototype exploring automated pump control and water-level monitoring.',
      },
      {
        title: 'Smart LPG Gas Safety and Consumption Monitoring System',
        slug: 'smart-lpg-safety-monitoring',
        description: 'An academic concept for household gas safety and consumption monitoring.',
      },
    ],
    sectionHref: '/projects/smart-water-pump',
    sectionLabel: 'Explore embedded systems work',
    exploring: false,
  },
  {
    id: 'robotics',
    name: 'Robotics and Automation',
    description: 'Learning the development environments and communication workflows used to explore physical robots.',
    symbol: 'BOT',
    color: '#a78bfa',
    radius: 3.7,
    inclination: [1.42, -0.68, 0.88],
    speed: -0.075,
    phase: 4.95,
    status: 'Learning and technical exploration',
    skills: ['Python SDK setup', 'Ubuntu and WSL2', 'Ethernet and ping diagnostics', 'SSH and ROS 2 exploration'],
    technologies: ['Python', 'Unitree SDK', 'Linux', 'WSL2'],
    projects: [
      {
        title: 'Unitree Go2 Robotics Exploration',
        slug: 'unitree-go2-robotics-exploration',
        description: 'SDK installation and robot-connectivity exploration.',
      },
    ],
    sectionHref: '/projects/unitree-go2-robotics-exploration',
    sectionLabel: 'Explore robotics work',
    exploring: true,
  },
  {
    id: 'design',
    name: 'Engineering Design and CAD',
    description: 'Applying modelling and technical representation to mechanical design exercises.',
    symbol: 'CAD',
    color: '#e6a543',
    radius: 3.35,
    inclination: [-0.58, 0.92, 1.2],
    speed: 0.1,
    phase: 3.55,
    status: 'Practical engineering work',
    skills: ['Part modelling', 'Assemblies', 'Technical drawings', 'Dimensions and exploded views'],
    technologies: ['SolidWorks'],
    projects: [
      {
        title: 'Engineering CAD and SolidWorks Modelling',
        slug: 'engineering-cad-solidworks',
        description: 'Mechanical modelling work across ship, vehicle-frame, and bunk designs.',
      },
    ],
    sectionHref: '/projects/engineering-cad-solidworks',
    sectionLabel: 'Explore CAD work',
    exploring: false,
  },
  {
    id: 'materials',
    name: 'AI Applications and Material Selection',
    description: 'Exploring how material properties, engineering constraints, and recommendation logic can support material selection.',
    symbol: 'MAT',
    color: '#f184b5',
    radius: 3.15,
    inclination: [0.52, 1.18, -0.78],
    speed: 0.085,
    phase: 2.5,
    status: 'Software in development',
    skills: ['Material-property datasets', 'Constraint-based filtering', 'Material comparisons', 'Recommendation logic exploration'],
    technologies: ['Python', 'Material-property data'],
    projects: [
      {
        title: 'AI-Powered Engineering Material Selection Platform',
        slug: 'engineering-material-selection-platform',
        description: 'An engineering intelligence platform under development.',
      },
    ],
    sectionHref: '/projects/engineering-material-selection-platform',
    sectionLabel: 'Explore the material selector',
    exploring: true,
  },
  {
    id: 'research',
    name: 'Research and Engineering Intelligence',
    description: 'Contributing to published research and investigating engineering questions through structured study.',
    symbol: 'R&D',
    color: '#42c8e4',
    radius: 3.85,
    inclination: [0.82, -0.34, 0.7],
    speed: 0.07,
    phase: 1.1,
    status: 'Published contribution and ongoing inquiry',
    skills: ['Experimental research', 'Technical reports', 'Optimization coursework', 'Engineering investigation'],
    technologies: ['Research methods', 'Jupyter Notebook', 'LaTeX'],
    projects: [
      {
        title: 'Mixed-mode Solar Dryer Research',
        slug: 'mixed-mode-solar-dryer-research',
        description: 'Published research on a thermal-mass-enhanced solar dryer.',
      },
      {
        title: 'Metaheuristic Algorithms Coursework',
        slug: 'metaheuristic-algorithms-coursework',
        description: 'Group coursework applying optimization methods to classic problems.',
      },
    ],
    sectionHref: '/learning#research',
    sectionLabel: 'Explore research',
    exploring: true,
  },
  {
    id: 'education',
    name: 'Technical Education and Tutoring',
    description: 'Helping learners build understanding through tutoring, study resources, presentations, and practical demonstrations.',
    symbol: 'EDU',
    color: '#8fc37a',
    radius: 2.95,
    inclination: [-0.42, -0.82, 0.38],
    speed: -0.09,
    phase: 5.8,
    status: 'Seven years of tutoring experience',
    skills: ['Lesson preparation', 'Technical explanation', 'Study material development', 'Practical demonstrations'],
    technologies: ['Presentation materials', 'Online meetings', 'Messaging platforms'],
    projects: [
      {
        title: 'Engineering Course Learning Resources',
        slug: 'engineering-learning-resources',
        description: 'Structured course resources, worked examples, and technical diagrams.',
      },
    ],
    sectionHref: '/tutoring',
    sectionLabel: 'Explore teaching and tutoring',
    exploring: false,
  },
];
