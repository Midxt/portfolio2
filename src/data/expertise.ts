export interface ExpertiseArea {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: 'code' | 'cpu' | 'cube' | 'fileText' | 'bot' | 'layers' | 'flask';
  primaryTool?: string;
  relatedProjects?: { slug: string; title: string }[];
}

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: 'software',
    title: 'Software Engineering and Application Design',
    description:
      'Building and planning software experiences, from responsive web interfaces to application architecture and data-backed services.',
    items: [
      'Frontend and web application development',
      'React and TypeScript interfaces',
      'Software architecture and design documentation',
      'API and relational data modelling',
    ],
    icon: 'code',
    relatedProjects: [
      { slug: 'bth-world-platform', title: 'BTH WORLD — Bayaan Tech Hub' },
      { slug: 'personal-portfolio-website', title: 'Portfolio Website Design and Development' },
      { slug: 'islamic-companion', title: 'Islamic Companion' },
    ],
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems and IoT',
    description:
      'Exploring the intersection of software and electronics through automation concepts, monitoring systems, and connected-device architecture.',
    items: [
      'Microcontroller programming exploration',
      'Water-level monitoring and pump automation concepts',
      'Sensor-based safety and consumption monitoring',
      'Device communication and firmware-security research',
    ],
    icon: 'cpu',
    relatedProjects: [
      { slug: 'smart-water-pump-automation-system', title: 'Smart Water Pump Automation System' },
      { slug: 'smart-lpg-safety-monitoring', title: 'Smart LPG Gas Safety and Consumption Monitoring System' },
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics and Automation',
    description:
      'Developing familiarity with Python-based robot SDKs, device communication, and the systems needed to connect software with physical robots.',
    items: [
      'Unitree Go2 EDU SDK exploration',
      'Python robotics development',
      'Linux and WSL2 environment investigation',
      'Networking and ROS 2 communication research',
    ],
    icon: 'bot',
    relatedProjects: [
      { slug: 'robotics-programming-sdk-exploration', title: 'Robotics Programming and SDK Exploration' },
    ],
  },
  {
    id: 'engineering-design',
    title: 'Engineering Design and CAD',
    description:
      'Using CAD and design exercises to explore mechanical modelling, assemblies, technical representation, and electrical layouts.',
    items: [
      '3D part modelling and mechanical assemblies',
      'Ship, vehicle-frame, and bunk modelling exercises',
      'Exploded views and engineering drawings',
      'Electrical and solar system design exercises',
    ],
    icon: 'cube',
    primaryTool: 'SolidWorks',
    relatedProjects: [
      { slug: 'solidworks-modelling-practice', title: 'SolidWorks Modelling and Engineering Practice' },
      { slug: 'electrical-and-solar-design-exercises', title: 'Electrical and Solar System Design Exercises' },
    ],
  },
  {
    id: 'materials-ai',
    title: 'Engineering Materials and AI-Assisted Selection',
    description:
      'Combining material-property data, engineering constraints, and software ideas to explore better-supported material-selection workflows.',
    items: [
      'Material-property dataset development',
      'Constraint-based filtering and comparison',
      'Multi-criteria recommendation concepts',
      'Engineering data presentation',
    ],
    icon: 'layers',
    relatedProjects: [
      { slug: 'engineering-material-selection-platform', title: 'AI-Powered Engineering Material Selection Platform' },
    ],
  },
  {
    id: 'research-and-communication',
    title: 'Research, Documentation, and Technical Communication',
    description:
      'Investigating technical questions and turning engineering information into structured reports, learning material, governance documents, and presentations.',
    items: [
      'Academic research and conference materials',
      'Technical and institutional documentation',
      'Engineering course resources and tutoring',
      'Optimization and AI/ML coursework',
    ],
    icon: 'fileText',
    relatedProjects: [
      { slug: 'mixed-mode-solar-dryer-research', title: 'Mixed-Mode Solar Dryer Research' },
      { slug: 'metaheuristic-algorithms-coursework', title: 'Metaheuristic Algorithms Coursework' },
      { slug: 'academic-document-engineering', title: 'Academic Document Engineering and Formatting' },
    ],
  },
  {
    id: 'creative-coding',
    title: 'Creative Coding and 3D Graphics',
    description:
      'Exploring real-time graphics and visual systems as part of web and creative coding projects.',
    items: [
      'Three.js scene development',
      'WebGL rendering',
      'GLSL shader experimentation',
      'Interactive 3D interface design',
    ],
    icon: 'flask',
    relatedProjects: [
      { slug: 'webgl-solar-position-wallpaper', title: 'Photorealistic WebGL Live Wallpaper' },
      { slug: 'personal-portfolio-website', title: 'Portfolio Website Design and Development' },
    ],
  },
];
