export type ProjectCategory =
  | 'software'
  | 'embedded'
  | 'robotics'
  | 'engineering-design'
  | 'research'
  | 'academic';

export type ProjectStatus =
  | 'Completed'
  | 'Published'
  | 'In Development'
  | 'Prototype / Testing'
  | 'Research / Exploration'
  | 'Academic Project'
  | 'Technical Contribution'
  | 'Learning / Experiment';

export type ProjectVisualKind =
  | 'water'
  | 'materials'
  | 'lpg'
  | 'robotics'
  | 'cad'
  | 'research'
  | 'documents'
  | 'portfolio';

export interface ProjectFeature {
  name: string;
  stage: 'Implemented' | 'Experimental' | 'Planned' | 'Proposed' | 'In Development';
}

export interface ProjectMeasurement {
  label: string;
  value: number;
  unit: string;
  scale: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  status: ProjectStatus;
  focusAreas: string[];
  technologies: string[];
  visual: ProjectVisualKind;
  images: { src: string; alt: string; caption: string }[];
  externalUrl?: string;
  objectives?: string[];
  approach?: string[];
  contribution?: string;
  architecture?: string[];
  features?: ProjectFeature[];
  modules?: string[];
  outcomes?: string[];
  authors?: string[];
  publicationTitle?: string;
  measurements?: ProjectMeasurement[];
}

export const projectCategories: {
  id: ProjectCategory | 'all';
  label: string;
}[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'software', label: 'Software Engineering' },
  { id: 'embedded', label: 'Embedded Systems and IoT' },
  { id: 'robotics', label: 'Robotics and Automation' },
  { id: 'engineering-design', label: 'Engineering Design and CAD' },
  { id: 'research', label: 'Research and Engineering Intelligence' },
  { id: 'academic', label: 'Academic and Technical Projects' },
];

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  software: 'Software Engineering',
  embedded: 'Embedded Systems and IoT',
  robotics: 'Robotics and Automation',
  'engineering-design': 'Engineering Design and CAD',
  research: 'Research and Engineering Intelligence',
  academic: 'Academic and Technical Projects',
};

export const projects: Project[] = [
  {
    id: 'water-pump',
    slug: 'smart-water-pump',
    title: 'Smart Water Pump',
    category: 'embedded',
    description:
      'An intelligent water-pump automation project intended to improve water management and reduce overflow through automated monitoring and control.',
    status: 'Prototype / Testing',
    focusAreas: [
      'Water-level monitoring',
      'Automated pump control',
      'Embedded systems',
      'Water management',
    ],
    technologies: ['KiCad', 'Embedded systems'],
    visual: 'water',
    images: [],
    objectives: [
      'Explore automated monitoring and control to support practical water management.',
      'Reduce the risk of tank overflow through an embedded-system approach.',
    ],
    approach: [
      'Developed an initial circuit design in KiCad.',
      'Edited an existing PCB layout supplied to me as part of the project work.',
    ],
    contribution:
      'Contributed the initial circuit design and edited a PCB layout supplied to me.',
    architecture: [
      'Water-level sensing',
      'Embedded control logic',
      'Pump actuation',
    ],
  },
  {
    id: 'material-selection',
    slug: 'engineering-material-selection-platform',
    title: 'AI-Powered Engineering Material Selection Platform',
    category: 'research',
    description:
      'An engineering intelligence platform in development to help compare candidate materials against engineering properties, constraints, and selection priorities.',
    status: 'In Development',
    technologies: ['Python', 'Material-property data'],
    visual: 'materials',
    images: [
      {
        src: '/images/projects/material-selector-recommendation-code.png',
        alt: 'Recommendation logic development workspace for the engineering material selection platform.',
        caption: 'Material selection development workspace',
      },
    ],
    objectives: [
      'Help users shortlist materials based on properties and engineering constraints.',
      'Make property trade-offs and selection priorities easier to review.',
    ],
    architecture: [
      'User Interface',
      'Application and API',
      'AI and recommendation engine',
      'Material data layer',
      'Infrastructure',
    ],
    features: [
      { name: 'Property dataset development', stage: 'In Development' },
      { name: 'Recommendation logic', stage: 'Experimental' },
      { name: 'Constraint input and candidate filtering', stage: 'Planned' },
      { name: 'Material comparison and alternatives', stage: 'Planned' },
      { name: 'Property visualizations and engineering reports', stage: 'Planned' },
    ],
    focusAreas: [
      'Engineering material properties',
      'Tensile and yield strength',
      'Density and hardness',
      'Elastic modulus and thermal conductivity',
      'Corrosion resistance',
      'Cost where reliable data is available',
      'Constraint-based filtering and comparison',
    ],
  },
  {
    id: 'lpg-safety',
    slug: 'smart-lpg-safety-monitoring',
    title: 'Smart LPG Gas Safety and Consumption Monitoring System',
    category: 'embedded',
    description:
      'An academic engineering concept for a low-cost embedded and IoT system intended to support household LPG safety and consumption monitoring.',
    status: 'Academic Project',
    focusAreas: [
      'Household gas safety',
      'Gas sensing',
      'Consumption monitoring',
      'Embedded systems and IoT',
    ],
    technologies: ['Microcontroller concepts', 'IoT concepts'],
    visual: 'lpg',
    images: [],
    objectives: [
      'Explore how a low-cost system could support awareness of household LPG use and safety.',
    ],
    modules: [
      'Gas sensing',
      'Consumption measurement',
      'Microcontroller-based processing',
      'Alert mechanisms',
      'Display and connectivity',
    ],
    approach: [
      'The listed modules describe the proposed system concept; they are not claims about installed or tested hardware.',
    ],
  },
  {
    id: 'robotics-sdk',
    slug: 'unitree-go2-robotics-exploration',
    title: 'Unitree Go2 Robotics Exploration',
    category: 'robotics',
    description:
      'Technical exploration of the Unitree Go2 EDU development environment, Python SDK setup, and network connectivity between a development computer and a physical robot.',
    status: 'Learning / Experiment',
    focusAreas: [
      'Windows and WSL2 development setup',
      'Ubuntu environment configuration',
      'Static Ethernet IP setup',
      'Ping and SSH investigation',
      'Python SDK installation',
      'ROS 2 Foxy and CycloneDDS exploration',
    ],
    technologies: [
      'Python',
      'Unitree Python SDK',
      'Windows',
      'WSL2',
      'Ubuntu',
      'Ethernet',
      'SSH',
      'ROS 2 Foxy exploration',
      'CycloneDDS exploration',
    ],
    visual: 'robotics',
    images: [
      {
        src: '/images/projects/unitree-go2-robot.png',
        alt: 'Unitree Go2 quadruped robot.',
        caption: 'Unitree Go2 EDU robot',
      },
      {
        src: '/images/projects/unitree-go2-ethernet-setup.png',
        alt: 'Diagram showing a Unitree Go2 connected to a user computer over Ethernet.',
        caption: 'Ethernet connection setup for robot development',
      },
      {
        src: '/images/projects/unitree-go2-development-workspace.png',
        alt: 'Python development workspace for Unitree Go2 SDK exploration.',
        caption: 'Unitree Go2 development environment',
      },
    ],
    objectives: [
      'Understand the environment and communication steps involved in exploring a robot SDK.',
    ],
    approach: [
      'Configured Windows, WSL2, and Ubuntu development environments.',
      'Investigated static Ethernet addressing, ping diagnostics, and SSH access.',
      'Cloned and installed the Unitree Python SDK in a Python virtual environment.',
      'Investigated ROS 2 Foxy and CycloneDDS for robotics communication.',
    ],
    contribution:
      'Set up and investigated the development environment and SDK workflow. This work does not claim autonomous navigation, custom locomotion algorithms, or advanced robot-control implementation.',
  },
  {
    id: 'solidworks-practice',
    slug: 'engineering-cad-solidworks',
    title: 'Engineering CAD and SolidWorks Modelling',
    category: 'engineering-design',
    description:
      'Practical engineering design work using SolidWorks to explore mechanical parts, assemblies, and technical representation.',
    status: 'Learning / Experiment',
    focusAreas: [
      'Ship modelling',
      'Vehicle frame modelling',
      'Bunk model and assembly',
      'Sketch-to-3D modelling',
      'Dimensions and annotations',
      'Assembly creation and exploded views',
    ],
    technologies: ['SolidWorks'],
    visual: 'cad',
    images: [
      {
        src: '/images/projects/solidworks-gear-assembly.jpg',
        alt: 'Exploded mechanical gear assembly model created in SolidWorks.',
        caption: 'SolidWorks mechanical gear assembly',
      },
    ],
    objectives: [
      'Develop practical modelling skills and communicate engineering geometry through assemblies and drawings.',
    ],
    approach: [
      'Build 3D models from sketches and dimensions.',
      'Organise components into assemblies and create exploded views.',
      'Use annotations and technical drawings to communicate model features.',
    ],
  },
  {
    id: 'solar-dryer-research',
    slug: 'mixed-mode-solar-dryer-research',
    title: 'Development of a Mixed-mode Thermal-mass enhanced Solar Dryer for Nutritional and Economic Food Preservation Benefits',
    category: 'research',
    description:
      'Research into the development and evaluation of a mixed-mode thermal-mass-enhanced solar dryer for food preservation and reduction of post-harvest losses, using potato (Solanum tuberosum) as the experimental material and comparing solar drying with open-sun drying.',
    status: 'Published',
    focusAreas: [
      'Solar drying',
      'Thermal mass',
      'Food preservation',
      'Post-harvest loss reduction',
      'Experimental comparison',
    ],
    technologies: ['Experimental research', 'Technical reporting'],
    visual: 'research',
    images: [],
    publicationTitle:
      'Development of a Mixed-mode Thermal-mass enhanced Solar Dryer for Nutritional and Economic Food Preservation Benefits',
    authors: ['Olubusade, J. E.', 'Idris, M. L.'],
    objectives: [
      'Investigate a mixed-mode thermal-mass-enhanced solar dryer for preserving food and reducing post-harvest losses.',
    ],
    approach: [
      'Evaluate potato (Solanum tuberosum) as the experimental material.',
      'Compare solar drying with open-sun drying.',
    ],
    contribution: 'Second author and research contributor.',
    measurements: [
      { label: 'Ambient temperature', value: 31.33, unit: '°C', scale: 'temperature' },
      { label: 'Dryer temperature', value: 45.1, unit: '°C', scale: 'temperature' },
      { label: 'Ambient relative humidity', value: 64.09, unit: '%', scale: 'humidity' },
      { label: 'Dryer relative humidity', value: 37.04, unit: '%', scale: 'humidity' },
    ],
    outcomes: [
      'The reported observations describe solar-dried potato as closer to fresh controls in colour, texture, weight retention, and structural integrity.',
      'Thermal mass supported drying beyond sunset.',
      'Open-sun samples exhibited quality deterioration.',
    ],
  },
  {
    id: 'metaheuristics-coursework',
    slug: 'metaheuristic-algorithms-coursework',
    title: 'Metaheuristic Algorithms Coursework',
    category: 'academic',
    description:
      'Group coursework exploring how metaheuristic algorithms can be applied to scheduling, N-Queens, and travelling-salesperson problems.',
    status: 'Academic Project',
    focusAreas: [
      'Genetic Algorithms',
      'Simulated Annealing',
      'Tabu Search',
      'Particle Swarm Optimization',
      'Ant Colony Optimization',
      'Permutation Flow-Shop Scheduling',
      'N-Queens and travelling-salesperson problems',
    ],
    technologies: ['Python', 'Jupyter Notebook'],
    visual: 'research',
    images: [],
    objectives: [
      'Compare algorithmic approaches across classic optimization problems.',
    ],
    approach: [
      'Implement and run experiments in Jupyter notebooks.',
      'Prepare formal reports and presentation materials for group coursework.',
    ],
  },
  {
    id: 'engineering-learning-resources',
    slug: 'engineering-learning-resources',
    title: 'Engineering Course Learning Resources',
    category: 'academic',
    description:
      'Structured learning and teaching resources developed around engineering materials, engineering mathematics, and strength of materials.',
    status: 'Academic Project',
    focusAreas: [
      'GET 202: Introduction to Engineering Materials',
      'GET 210: Engineering Mathematics II',
      'SUN-GET 228: Strength of Materials',
      'Structural truss analysis',
      'Worked examples and technical diagrams',
    ],
    technologies: ['LaTeX', 'SVG', 'Microsoft Word'],
    visual: 'documents',
    images: [],
    objectives: [
      'Make engineering concepts easier to study through structured explanations and technical visuals.',
    ],
    approach: [
      'Prepare worked examples and course walkthroughs.',
      'Use typeset equations and diagrams to support explanations.',
    ],
  },
  {
    id: 'academic-document-engineering',
    slug: 'academic-document-engineering',
    title: 'Academic Document Engineering and Formatting',
    category: 'academic',
    description:
      'Technical document work spanning academic manuscript formatting, institutional materials, workshop practice reports, and peer support with report structure and presentations.',
    status: 'Technical Contribution',
    focusAreas: [
      'Conference-template manuscript formatting',
      'Student handbook formatting',
      'Workshop practice reports',
      'SIWES report structure and defense slides',
      'Technical document production',
    ],
    technologies: ['python-docx', 'Pandoc', 'Node.js docx', 'XML editing', 'LaTeX'],
    visual: 'documents',
    images: [],
    objectives: [
      'Communicate technical and academic information in clear, structured documents.',
    ],
    approach: [
      'Format manuscripts to match submission templates.',
      'Prepare reports and support peers with report structure and defense materials.',
    ],
    contribution:
      'Prepared and reformatted documents and supported peers with report and presentation structure.',
  },
  {
    id: 'security-proposal',
    slug: 'security-emergency-response-proposal',
    title: 'Security and Emergency Response Proposal',
    category: 'academic',
    description:
      'A government-facing proposal deck describing a national smart security and emergency-response platform under a public-private partnership framework.',
    status: 'Technical Contribution',
    focusAreas: [
      'Technical proposal development',
      'Smart security and emergency response',
      'Public-private partnership presentation',
      'Stakeholder communication',
    ],
    technologies: ['PowerPoint'],
    visual: 'documents',
    images: [],
    objectives: [
      'Communicate a proposed security and emergency-response platform and its partnership model.',
    ],
    contribution: 'Contributed to structuring the proposal presentation.',
  },
  {
    id: 'entrepreneurship-presentation',
    slug: 'entrepreneurship-in-nigeria-presentation',
    title: 'Entrepreneurship in Nigeria Group Presentation',
    category: 'academic',
    description:
      'A group presentation exploring entrepreneurship in Nigeria through a business profile and a liquid-soap product concept.',
    status: 'Academic Project',
    focusAreas: [
      'Entrepreneurship case study',
      'Group presentation planning',
      'Product concept communication',
      'Supporting written material',
    ],
    technologies: ['PDF presentation'],
    visual: 'documents',
    images: [],
  },
  {
    id: 'portfolio-website',
    slug: 'personal-portfolio-website',
    title: 'Personal Technical Portfolio',
    category: 'software',
    description:
      'A responsive React and TypeScript portfolio that presents engineering projects, research, experience, and technical learning through interactive visualizations and case studies.',
    status: 'In Development',
    focusAreas: [
      'Responsive interface design',
      'Data-driven project content',
      'Interactive orbital visualization',
      'Accessible navigation and filtering',
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'Vite', 'CSS'],
    visual: 'portfolio',
    images: [],
  },
];

export const featuredProjectSlugs = [
  'smart-water-pump',
  'engineering-material-selection-platform',
  'unitree-go2-robotics-exploration',
  'mixed-mode-solar-dryer-research',
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
