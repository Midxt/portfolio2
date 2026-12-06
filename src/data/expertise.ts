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
    title: 'Software Engineering',
    description:
      'Building responsive interfaces and exploring application architecture, data, and software design.',
    items: [
      'Frontend and web application development',
      'React and TypeScript interfaces',
      'Software architecture and design documentation',
      'Database and API architecture exposure',
    ],
    icon: 'code',
    relatedProjects: [
      { slug: 'personal-portfolio-website', title: 'Personal Technical Portfolio' },
      { slug: 'engineering-material-selection-platform', title: 'AI-Powered Engineering Material Selection Platform' },
    ],
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems and IoT',
    description:
      'Exploring the interaction between sensors, microcontrollers, circuits, and connected-device ideas.',
    items: [
      'Initial circuit design and PCB layout contribution',
      'Water-level monitoring and pump automation concepts',
      'Proposed gas-safety and consumption-monitoring modules',
      'Firmware-security research',
    ],
    icon: 'cpu',
    relatedProjects: [
      { slug: 'smart-water-pump', title: 'Smart Water Pump' },
      { slug: 'smart-lpg-safety-monitoring', title: 'Smart LPG Gas Safety and Consumption Monitoring System' },
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics and Automation',
    description:
      'Learning robot SDK workflows, device connectivity, and the systems needed to connect software with physical robots.',
    items: [
      'Unitree Go2 EDU SDK setup and Python environment',
      'Linux and WSL2 development setup',
      'Ethernet, ping, and SSH investigation',
      'ROS 2 Foxy and CycloneDDS exploration',
    ],
    icon: 'bot',
    relatedProjects: [
      { slug: 'unitree-go2-robotics-exploration', title: 'Unitree Go2 Robotics Exploration' },
    ],
  },
  {
    id: 'engineering-design',
    title: 'Engineering Design and CAD',
    description:
      'Using SolidWorks and engineering exercises to explore mechanical modelling, assemblies, and technical representation.',
    items: [
      'Ship and vehicle-frame modelling',
      'Bunk modelling and assembly creation',
      'Dimensions, annotations, and exploded views',
      'Electrical and solar system design exercises',
    ],
    icon: 'cube',
    primaryTool: 'SolidWorks',
    relatedProjects: [
      { slug: 'engineering-cad-solidworks', title: 'Engineering CAD and SolidWorks Modelling' },
    ],
  },
  {
    id: 'engineering-intelligence',
    title: 'AI Applications and Engineering Intelligence',
    description:
      'Exploring how material-property data, engineering constraints, and software can support material selection.',
    items: [
      'Material-property data organization',
      'Constraint-based filtering and comparison',
      'Recommendation logic exploration',
      'Engineering-property visualization concepts',
    ],
    icon: 'layers',
    relatedProjects: [
      { slug: 'engineering-material-selection-platform', title: 'AI-Powered Engineering Material Selection Platform' },
    ],
  },
  {
    id: 'research-and-communication',
    title: 'Research, Education, and Technical Communication',
    description:
      'Contributing to engineering research and making technical information clear through learning resources, tutoring, and documentation.',
    items: [
      'Published solar-dryer research contribution',
      'Engineering course resources and tutoring',
      'Academic and technical document formatting',
      'Optimization coursework and technical reports',
    ],
    icon: 'fileText',
    relatedProjects: [
      { slug: 'mixed-mode-solar-dryer-research', title: 'Published Solar Dryer Research' },
      { slug: 'engineering-learning-resources', title: 'Engineering Course Learning Resources' },
      { slug: 'academic-document-engineering', title: 'Academic Document Engineering and Formatting' },
    ],
  },
];
