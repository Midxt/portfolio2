export interface ToolCategory {
  id: string;
  title: string;
  tools: string[];
  stage: string;
  relatedProjects?: { title: string; slug: string }[];
}

export const toolCategories: ToolCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming languages in use',
    tools: ['JavaScript', 'TypeScript', 'Python', 'SQL'],
    stage: 'Used in project, coursework, or data work',
    relatedProjects: [
      { title: 'Robotics Programming and SDK Exploration', slug: 'robotics-programming-sdk-exploration' },
      { title: 'Metaheuristic Algorithms Coursework', slug: 'metaheuristic-algorithms-coursework' },
    ],
  },
  {
    id: 'languages-learning',
    title: 'Programming languages being learned',
    tools: ['C++', 'Java', 'R'],
    stage: 'Learning; not presented as advanced proficiency',
  },
  {
    id: 'frontend-and-graphics',
    title: 'Frontend and graphics',
    tools: ['React', 'React Native', 'HTML', 'CSS', 'Three.js', 'WebGL', 'GLSL'],
    stage: 'Used or explored in software and creative coding work',
    relatedProjects: [
      { title: 'Portfolio Website Design and Development', slug: 'personal-portfolio-website' },
      { title: 'Photorealistic WebGL Live Wallpaper', slug: 'webgl-solar-position-wallpaper' },
    ],
  },
  {
    id: 'backend-and-data',
    title: 'Backend and database systems',
    tools: ['PostgreSQL', 'NestJS', 'Prisma', 'Supabase', 'Docker Compose', 'REST APIs'],
    stage: 'Project development, architecture, or planning; deployment varies by project',
    relatedProjects: [
      { title: 'BTH WORLD — Bayaan Tech Hub', slug: 'bth-world-platform' },
      { title: 'SUESA Digital Platform', slug: 'suesa-digital-platform' },
    ],
  },
  {
    id: 'embedded-and-robotics',
    title: 'Embedded systems and robotics',
    tools: ['Microcontroller programming', 'Unitree SDK2 Python', 'ROS 2', 'CycloneDDS'],
    stage: 'Practical exploration and technical investigation',
    relatedProjects: [
      { title: 'Smart Water Pump Automation System', slug: 'smart-water-pump-automation-system' },
      { title: 'Robotics Programming and SDK Exploration', slug: 'robotics-programming-sdk-exploration' },
    ],
  },
  {
    id: 'cad-and-electronics',
    title: 'Engineering design and electronics',
    tools: ['SolidWorks', 'KiCad'],
    stage: 'Selected modelling, drawing, and electronics design exercises',
    relatedProjects: [
      { title: 'SolidWorks Modelling and Engineering Practice', slug: 'solidworks-modelling-practice' },
      { title: 'Electrical and Solar System Design Exercises', slug: 'electrical-and-solar-design-exercises' },
    ],
  },
  {
    id: 'systems-and-networking',
    title: 'Operating systems and networking',
    tools: ['Windows', 'Linux', 'Ubuntu', 'WSL2', 'Ethernet', 'SSH'],
    stage: 'Environment configuration and troubleshooting investigations',
  },
  {
    id: 'research-and-documentation',
    title: 'Research and technical documentation',
    tools: ['Python-docx', 'Pandoc', 'Node.js docx', 'XML editing', 'LaTeX', 'APA 7'],
    stage: 'Used for reports, academic formatting, study resources, and presentations',
    relatedProjects: [
      { title: 'Academic Document Engineering and Formatting', slug: 'academic-document-engineering' },
      { title: 'Mixed-Mode Solar Dryer Research', slug: 'mixed-mode-solar-dryer-research' },
    ],
  },
];
