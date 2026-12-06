export interface ToolCategory {
  id: string;
  title: string;
  tools: string[];
  stage: string;
  relatedProjects?: { title: string; slug: string }[];
}

export const toolCategories: ToolCategory[] = [
  {
    id: 'software-development',
    title: 'Programming and Software Development',
    tools: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS', 'React'],
    stage: 'Practical Use',
    relatedProjects: [
      { title: 'Personal Technical Portfolio', slug: 'personal-portfolio-website' },
      { title: 'AI-Powered Engineering Material Selection Platform', slug: 'engineering-material-selection-platform' },
    ],
  },
  {
    id: 'backend-and-data',
    title: 'Databases and Backend Architecture',
    tools: ['PostgreSQL', 'Prisma', 'Supabase'],
    stage: 'Familiarity',
  },
  {
    id: 'embedded-and-electronics',
    title: 'Embedded Systems and Electronics',
    tools: ['KiCad', 'Circuit design'],
    stage: 'Practical Use',
    relatedProjects: [
      { title: 'Smart Water Pump', slug: 'smart-water-pump' },
      { title: 'Smart LPG Gas Safety and Consumption Monitoring System', slug: 'smart-lpg-safety-monitoring' },
    ],
  },
  {
    id: 'robotics-and-systems',
    title: 'Robotics and Systems',
    tools: ['Python SDK setup', 'Linux', 'Ubuntu', 'WSL2', 'Ethernet', 'SSH'],
    stage: 'Exploration',
    relatedProjects: [
      { title: 'Unitree Go2 Robotics Exploration', slug: 'unitree-go2-robotics-exploration' },
    ],
  },
  {
    id: 'embedded-exploration',
    title: 'Embedded Systems and IoT Exploration',
    tools: ['Microcontroller programming concepts', 'IoT concepts', 'Firmware security research'],
    stage: 'Exploration',
    relatedProjects: [
      { title: 'Smart Water Pump', slug: 'smart-water-pump' },
      { title: 'Smart LPG Gas Safety and Consumption Monitoring System', slug: 'smart-lpg-safety-monitoring' },
    ],
  },
  {
    id: 'robotics-middleware',
    title: 'Robotics Middleware Exploration',
    tools: ['ROS 2 Foxy', 'CycloneDDS'],
    stage: 'Exploration',
    relatedProjects: [
      { title: 'Unitree Go2 Robotics Exploration', slug: 'unitree-go2-robotics-exploration' },
    ],
  },
  {
    id: 'engineering-design',
    title: 'Engineering Design',
    tools: ['SolidWorks', '3D modelling', 'Assembly design', 'Technical drawing', 'Dimensioning and annotation', 'Exploded views'],
    stage: 'Practical Use',
    relatedProjects: [
      { title: 'Engineering CAD and SolidWorks Modelling', slug: 'engineering-cad-solidworks' },
    ],
  },
  {
    id: 'research-and-documentation',
    title: 'Research and Technical Documentation',
    tools: ['Jupyter Notebook', 'LaTeX', 'python-docx', 'Pandoc', 'Node.js docx', 'XML editing'],
    stage: 'Practical Use',
    relatedProjects: [
      { title: 'Mixed-mode Solar Dryer Research', slug: 'mixed-mode-solar-dryer-research' },
      { title: 'Engineering Course Learning Resources', slug: 'engineering-learning-resources' },
    ],
  },
  {
    id: 'currently-learning',
    title: 'Currently Learning',
    tools: ['R', 'Java', 'C++'],
    stage: 'Currently Learning',
  },
];
