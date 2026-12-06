export interface ResearchEntry {
  id: string;
  title: string;
  question: string;
  motivation: string;
  approach: string[];
  tools: string[];
  findings: string;
  status: string;
  relatedProject?: { title: string; slug: string };
}

export const researchEntries: ResearchEntry[] = [
  {
    id: 'microcontroller-comparison',
    title: 'ATmega328A and ESP32 Comparison',
    question:
      'How do the ATmega328A and ESP32 differ for embedded-system and connected-device use cases?',
    motivation:
      'Compare microcontroller options while learning about embedded control, connectivity, and project constraints.',
    approach: [
      'Review device capabilities and design considerations from technical references.',
      'Relate the comparison to embedded automation and IoT project needs.',
    ],
    tools: ['Datasheets', 'Technical references', 'Embedded-system project notes'],
    findings:
      'The work is exploratory and does not present an unverified comparison as a final device selection.',
    status: 'Research / Exploration',
    relatedProject: { title: 'Smart Water Pump', slug: 'smart-water-pump' },
  },
  {
    id: 'firmware-security',
    title: 'Embedded Firmware Security and Remote Update Architecture',
    question:
      'What design considerations affect secure device identity, firmware updates, and remote monitoring in embedded systems?',
    motivation:
      'Understand the boundary between local device operation and connected monitoring services.',
    approach: [
      'Investigate firmware-security concepts and remote-update architecture.',
      'Study how device communication and update mechanisms affect system design.',
    ],
    tools: ['Embedded-system architecture research', 'Firmware documentation'],
    findings:
      'This is architecture research and exploration, not a completed remote-update implementation.',
    status: 'Research / Exploration',
    relatedProject: { title: 'Smart Water Pump', slug: 'smart-water-pump' },
  },
  {
    id: 'material-properties',
    title: 'Engineering Material Properties and Selection Methods',
    question:
      'How can material-property data and engineering constraints support the selection of candidate materials?',
    motivation:
      'Connect engineering material data with a usable material-selection workflow.',
    approach: [
      'Organize and review material-property datasets.',
      'Explore constraint-based filtering, comparison, and recommendation methods.',
    ],
    tools: ['Material-property datasets', 'Python recommendation logic'],
    findings:
      'This investigation informs the material selection platform in development.',
    status: 'Research / Exploration',
    relatedProject: {
      title: 'AI-Powered Engineering Material Selection Platform',
      slug: 'engineering-material-selection-platform',
    },
  },
  {
    id: 'application-architecture',
    title: 'Application and Database Architecture Study',
    question:
      'How can modular application boundaries and relational data models support a growing software system?',
    motivation:
      'Build understanding of backend architecture alongside frontend application work.',
    approach: [
      'Study modular monolith patterns and REST API boundaries.',
      'Explore relational schemas, entity-relationship diagrams, PostgreSQL, and Prisma.',
    ],
    tools: ['PostgreSQL', 'Prisma', 'Docker Compose', 'Architecture diagrams'],
    findings:
      'This entry records architecture study and planning rather than production deployment.',
    status: 'Research / Exploration',
  },
];
