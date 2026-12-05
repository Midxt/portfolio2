export type ProjectStatus =
  | 'ongoing'
  | 'academic'
  | 'learning'
  | 'conceptual'
  | 'completed';

export type ProjectCategory =
  | 'software'
  | 'embedded'
  | 'engineering'
  | 'robotics';

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  background: string;
  problem: string;
  objectives: string[];
  proposedSolution: string;
  architecture: string[];
  focusAreas: string[];
  technologies: string[];
  contribution: string;
  challenges: string[];
  status: ProjectStatus;
  statusLabel: string;
  category: ProjectCategory;
  futureImprovements: string[];
  images: { src: string; alt: string }[];
  link?: string;
}

export const projectCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'software', label: 'Software' },
  { id: 'embedded', label: 'Embedded & IoT' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'robotics', label: 'Robotics' },
];

export const projects: Project[] = [
  {
    id: 'material-selection',
    slug: 'engineering-material-selection-platform',
    title: 'AI-Powered Engineering Material Selection Platform',
    shortDescription:
      'An engineering-focused platform concept designed to support material selection using engineering requirements, material properties, and intelligent recommendation techniques.',
    overview:
      'A conceptual and ongoing platform idea that aims to help engineers evaluate materials against project requirements. The focus is on structuring engineering data, clarifying selection criteria, and exploring how intelligent recommendation techniques can support decision-making.',
    background:
      'Material selection often involves comparing many properties against competing constraints. This project explores how software can organise that process and make recommendation logic more transparent for engineering workflows.',
    problem:
      'Engineers frequently need to compare materials across multiple criteria without a clear, guided digital workflow for balancing requirements, properties, and trade-offs.',
    objectives: [
      'Define a structured approach to capturing material selection criteria.',
      'Organise engineering material properties for clearer comparison.',
      'Explore multi-criteria decision-making methods.',
      'Investigate AI-assisted recommendation patterns for engineering contexts.',
      'Present engineering data in a readable, practical interface.',
    ],
    proposedSolution:
      'A web-based platform concept that collects engineering requirements, maps them to material properties, and surfaces candidate materials using multi-criteria evaluation and AI-assisted recommendation techniques.',
    architecture: [
      'Requirement intake and criteria weighting.',
      'Material property data presentation layer.',
      'Multi-criteria evaluation workflow.',
      'Recommendation exploration interface.',
    ],
    focusAreas: [
      'Engineering material properties',
      'Material selection criteria',
      'Multi-criteria decision-making',
      'AI-assisted recommendations',
      'Engineering data presentation',
    ],
    technologies: ['React', 'TypeScript', 'Python', 'SQL'],
    contribution:
      'Concept development, problem framing, interface thinking, and exploration of recommendation and data-presentation approaches for engineering material selection.',
    challenges: [
      'Balancing technical depth with usable presentation of engineering data.',
      'Defining meaningful selection criteria without oversimplifying material science.',
      'Keeping recommendation logic explainable rather than opaque.',
    ],
    status: 'ongoing',
    statusLabel: 'Project development / ongoing work',
    category: 'software',
    futureImprovements: [
      'Expand material property datasets.',
      'Refine recommendation transparency.',
      'Improve comparison views for competing candidates.',
    ],
    images: [],
  },
  {
    id: 'lpg-safety',
    slug: 'smart-lpg-safety-monitoring',
    title: 'Smart LPG Gas Safety and Consumption Monitoring System',
    shortDescription:
      'A Computer Engineering project concept exploring how embedded systems and IoT technologies can support household LPG safety and consumption monitoring.',
    overview:
      'An academic project concept focused on combining sensors, embedded systems, and IoT ideas to monitor LPG usage and surface safety-related alerts for household contexts.',
    background:
      'Household LPG systems benefit from clearer visibility into consumption and early awareness of abnormal conditions. This project explores how computer engineering methods can support that need.',
    problem:
      'Limited everyday visibility into LPG consumption and safety conditions can make households slower to notice leaks, unusual usage, or system issues.',
    objectives: [
      'Explore sensor-based monitoring for LPG-related household use cases.',
      'Investigate embedded systems approaches for local sensing and alerts.',
      'Consider IoT pathways for remote visibility.',
      'Outline consumption tracking concepts.',
      'Document safety alert considerations.',
    ],
    proposedSolution:
      'A monitoring concept built around embedded sensing, local processing, consumption tracking, and alert pathways that can later connect through IoT-style communication.',
    architecture: [
      'Sensor input and signal conditioning.',
      'Embedded monitoring logic.',
      'Local alert pathways.',
      'Optional connectivity for remote visibility.',
      'Consumption tracking presentation.',
    ],
    focusAreas: [
      'Embedded systems',
      'Sensors and monitoring',
      'IoT integration',
      'Safety alerts',
      'Consumption tracking',
    ],
    technologies: ['Embedded systems', 'IoT', 'Sensors', 'Python'],
    contribution:
      'Concept framing, system exploration, and academic development of monitoring, safety, and consumption-tracking ideas within a Computer Engineering context.',
    challenges: [
      'Designing for safety-critical household contexts with appropriate caution.',
      'Balancing sensing accuracy with practical deployment constraints.',
      'Keeping the system concept realistic for academic development stages.',
    ],
    status: 'academic',
    statusLabel: 'Academic project development',
    category: 'embedded',
    futureImprovements: [
      'Refine sensor selection and validation approach.',
      'Strengthen alert reliability considerations.',
      'Explore clearer consumption visualisation.',
    ],
    images: [],
  },
  {
    id: 'solidworks-practice',
    slug: 'solidworks-modelling-practice',
    title: 'SolidWorks Modelling and Engineering Practice',
    shortDescription:
      'Practical experience exploring 3D mechanical modelling, assemblies, technical drawings, and engineering design workflows using SolidWorks.',
    overview:
      'Hands-on engineering practice focused on modelling parts, exploring assemblies, producing technical drawings, and building confidence with SolidWorks design workflows.',
    background:
      'Engineering design depends on clear modelling, documentation, and visualisation. This body of practice develops those fundamentals through practical SolidWorks work.',
    problem:
      'Turning engineering ideas into precise digital models and drawings requires structured practice with modelling tools, assemblies, dimensioning, and annotation.',
    objectives: [
      'Strengthen 3D part modelling skills.',
      'Practice mechanical assemblies.',
      'Produce technical drawings with dimensioning and annotations.',
      'Improve engineering visualisation habits.',
      'Build familiarity with SolidWorks workflows.',
    ],
    proposedSolution:
      'A continuing practice track of part modelling, assembly exploration, and drawing production using SolidWorks, including PCB-related and electromechanical component studies.',
    architecture: [
      'Part modelling workflow.',
      'Assembly construction.',
      'Technical drawing and annotation.',
      'Design review and refinement.',
    ],
    focusAreas: [
      '3D modelling',
      'Mechanical assemblies',
      'Technical drawings',
      'Dimensioning and annotations',
      'Engineering visualisation',
    ],
    technologies: ['SolidWorks', 'CAD', 'Technical drawing'],
    contribution:
      'Direct modelling practice, drawing preparation, and exploration of engineering design workflows through practical SolidWorks exercises.',
    challenges: [
      'Maintaining modelling accuracy while learning denser assemblies.',
      'Producing clear drawings with useful dimensioning.',
      'Connecting digital models to practical engineering intent.',
    ],
    status: 'learning',
    statusLabel: 'Practical learning and development',
    category: 'engineering',
    futureImprovements: [
      'Expand assembly complexity.',
      'Improve drawing standards consistency.',
      'Document modelling approaches for reuse.',
    ],
    images: [
      {
        src: '/images/projects/solidworks-pcb.png',
        alt: 'SolidWorks model of a PCB with electronic components',
      },
      {
        src: '/images/projects/solidworks-battery-holder.png',
        alt: 'SolidWorks model of a battery holder component',
      },
    ],
  },
  {
    id: 'robotics-sdk',
    slug: 'robotics-programming-sdk-exploration',
    title: 'Robotics Programming and SDK Exploration',
    shortDescription:
      'Exploration of robotics programming through Python, robot communication, SDK setup, and practical interaction with a Unitree Go2 EDU platform.',
    overview:
      'A technical learning track focused on robotics programming, SDK setup, Linux-based development, and practical communication with a Unitree Go2 EDU platform.',
    background:
      'Robotics development sits at the intersection of software, hardware communication, and experimentation. This exploration builds familiarity with that environment through Python and platform SDKs.',
    problem:
      'Working with real robot platforms requires comfort with SDKs, development environments, communication patterns, and careful experimental workflows.',
    objectives: [
      'Practice Python-based robotics programming.',
      'Explore robotics SDK setup and usage.',
      'Work within a Linux development environment.',
      'Understand robot communication patterns.',
      'Build confidence through controlled experimentation.',
    ],
    proposedSolution:
      'A learning-oriented exploration of the Unitree Go2 EDU platform covering SDK setup, Python interaction, communication experiments, and iterative technical practice.',
    architecture: [
      'Development environment setup.',
      'SDK configuration.',
      'Python control and communication scripts.',
      'Experimentation and observation loop.',
    ],
    focusAreas: [
      'Python programming',
      'Robotics SDK',
      'Linux development environment',
      'Robot communication',
      'Robotics experimentation',
    ],
    technologies: ['Python', 'Robotics SDK', 'Linux', 'Unitree Go2 EDU'],
    contribution:
      'Hands-on technical exploration covering environment setup, SDK familiarisation, Python-based interaction, and experimental robotics practice.',
    challenges: [
      'Navigating SDK setup and environment configuration.',
      'Understanding communication constraints during experimentation.',
      'Keeping exploration structured and safe.',
    ],
    status: 'learning',
    statusLabel: 'Learning and technical exploration',
    category: 'robotics',
    futureImprovements: [
      'Deepen SDK familiarity.',
      'Document reusable experiment notes.',
      'Explore more structured autonomy-related experiments.',
    ],
    images: [],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
