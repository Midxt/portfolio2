export interface ExpertiseArea {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: 'code' | 'cpu' | 'cube' | 'fileText';
  primaryTool?: string;
  relatedProjects?: { slug: string; title: string }[];
}

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: 'software',
    title: 'Software Development',
    description:
      'Developing software applications and modern web experiences with an interest in clean interfaces, practical functionality, and responsive digital solutions.',
    items: [
      'Web application development',
      'Frontend engineering',
      'Responsive interface development',
      'Software implementation',
      'Application interface development',
    ],
    icon: 'code',
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems and Microcontroller Programming',
    description:
      'Exploring the intersection of software and electronics by developing and studying systems that interact with physical devices.',
    items: [
      'Microcontroller programming',
      'Embedded system development',
      'Sensor-based monitoring',
      'Device control and automation',
      'IoT and connected-device exploration',
    ],
    icon: 'cpu',
    relatedProjects: [
      { slug: 'smart-water-pump-automation-system', title: 'Smart Water Pump Automation System' },
      { slug: 'smart-lpg-safety-monitoring', title: 'Smart LPG Gas Safety and Consumption Monitoring System' },
    ],
  },
  {
    id: 'engineering-design',
    title: 'Engineering Design and CAD',
    description:
      'Applying computer-aided design techniques to develop, assemble, and document engineering models.',
    items: [
      '3D part modelling',
      'Mechanical assemblies',
      'Engineering drawings',
      'Dimensioning and annotations',
      'Design visualisation',
    ],
    icon: 'cube',
    primaryTool: 'SolidWorks',
  },
  {
    id: 'research',
    title: 'Technical Research and Communication',
    description:
      'Investigating technical subjects and transforming complex information into clear, structured, and useful documentation.',
    items: [
      'Technical research',
      'Engineering documentation',
      'Report preparation',
      'Typesetting and formatting',
      'Technical presentations',
      'Technical knowledge communication',
    ],
    icon: 'fileText',
  },
];
