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
    id: "microcontroller-comparison",
    title: "ATmega328A and ESP32 Comparison",
    question:
      "How do the ATmega328A and ESP32 differ for embedded-system and connected-device use cases?",
    motivation:
      "Compare microcontroller options while learning about embedded control, connectivity, and project constraints.",
    approach: [
      "Review device capabilities and design considerations from technical references.",
      "Relate the comparison to embedded automation and IoT project needs.",
    ],
    tools: ["Datasheets and technical references", "Embedded-system project notes"],
    findings:
      "A verified comparison table or final device selection has not been supplied for publication.",
    status: "Technical comparison and learning activity",
  },
  {
    id: "firmware-security",
    title: "Embedded Firmware Security and Remote Update Architecture",
    question:
      "What design considerations affect secure device identity, firmware updates, and remote monitoring in embedded systems?",
    motivation:
      "Understand the boundary between local device operation and connected monitoring services.",
    approach: [
      "Investigate firmware-security concepts and remote update architecture.",
      "Study how device communication and update mechanisms affect system design.",
    ],
    tools: ["Embedded-system architecture research", "Firmware documentation"],
    findings:
      "This is architecture research; no completed remote-update implementation is claimed.",
    status: "Research and design exploration",
    relatedProject: {
      title: "Smart Water Pump Automation System",
      slug: "smart-water-pump-automation-system",
    },
  },
  {
    id: "material-properties",
    title: "Engineering Material Properties and Selection Methods",
    question:
      "How can material-property data and engineering constraints support the selection of candidate materials?",
    motivation:
      "Connect engineering material data with a usable material-selection workflow.",
    approach: [
      "Organise and review material-property datasets.",
      "Explore constraint-based filtering, comparison, and recommendation methods.",
    ],
    tools: ["Material-property datasets", "Python recommendation logic"],
    findings:
      "Recommendations and dataset coverage remain subject to validation; no quantified accuracy claim is made.",
    status: "Ongoing research and software development",
    relatedProject: {
      title: "AI-Powered Engineering Material Selection Platform",
      slug: "engineering-material-selection-platform",
    },
  },
  {
    id: "database-architecture",
    title: "Database and Application Architecture Study",
    question:
      "How can modular application boundaries and relational data models support a growing multi-service platform?",
    motivation:
      "Build understanding of backend architecture alongside frontend application work.",
    approach: [
      "Study modular monolith patterns and REST API boundaries.",
      "Explore relational schemas, entity-relationship diagrams, PostgreSQL, and Prisma.",
    ],
    tools: ["PostgreSQL", "Prisma", "Docker Compose", "Architecture diagrams"],
    findings:
      "This entry records study and planning; it does not claim production deployment or operational ownership.",
    status: "Architecture investigation",
    relatedProject: { title: "BTH WORLD — Bayaan Tech Hub", slug: "bth-world-platform" },
  },
  {
    id: "robotics-communication",
    title: "Robotics SDK and Device Communication Investigation",
    question:
      "What environment and network considerations are involved in exploring Python-based robot SDK communication?",
    motivation:
      "Learn how development tools, operating systems, and network setup connect software to a physical robot.",
    approach: [
      "Investigate Python SDK setup and Linux/WSL2 development environments.",
      "Explore IP configuration, SSH, ROS 2 Foxy, and CycloneDDS references.",
    ],
    tools: ["Python", "Unitree SDK2", "Ubuntu", "WSL2", "ROS 2 investigation", "CycloneDDS investigation"],
    findings:
      "The activity is exploratory; no completed autonomous robotics system is claimed.",
    status: "Ongoing learning and technical investigation",
    relatedProject: {
      title: "Robotics Programming and SDK Exploration",
      slug: "robotics-programming-sdk-exploration",
    },
  },
];
