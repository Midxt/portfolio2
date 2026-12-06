export interface TechnicalEngagement {
  id: string;
  discipline: string;
  title: string;
  objective: string;
  environment: string[];
  activities: string[];
  outcome: string;
  status: string;
}

export interface AttendedEvent {
  id: string;
  name: string;
}

export const eventAttendance: AttendedEvent[] = [
  { id: 'thedrive-2026', name: 'TheDrive 2026' },
  { id: 'amettsa-convention-5', name: 'AMETTSA Convention 5.0' },
  { id: 'ku8-2026', name: 'KU8+ International Conference 2026' },
  { id: 'indabax-nigeria-2025', name: 'IndabaX Nigeria 2025' },
];

export const technicalEngagements: TechnicalEngagement[] = [
  {
    id: "systems-administration",
    discipline: "Operating systems",
    title: "Operating System and Development Environment Setup",
    objective:
      "Investigate and configure desktop and development environments used for engineering and software work.",
    environment: ["Windows", "Linux", "Ubuntu", "WSL2", "Python virtual environments"],
    activities: [
      "Ubuntu and WSL2 environment setup and configuration",
      "Python environment setup and package troubleshooting",
      "Android operating-system and filesystem exploration",
      "Disk and storage diagnostics",
    ],
    outcome:
      "Activities span multiple environments; no single resolution is claimed for every investigation.",
    status: "Configuration and troubleshooting experience",
  },
  {
    id: "network-diagnostics",
    discipline: "Networking and connectivity",
    title: "Local Network and Device Connectivity Diagnostics",
    objective:
      "Investigate local network configuration and connectivity between development devices and systems.",
    environment: ["Ethernet", "Static IP addressing", "Ping", "SSH", "Local development networks"],
    activities: [
      "Review Ethernet configuration and IP addressing",
      "Use ping diagnostics to investigate reachability",
      "Explore SSH connectivity and robot network communication",
      "Review local network requirements for development tools",
    ],
    outcome:
      "Connectivity investigations are documented as exploration; robot communication is not presented as a completed autonomous system.",
    status: "Investigation and ongoing learning",
  },
  {
    id: "development-troubleshooting",
    discipline: "Development environments",
    title: "Repository, SDK, and Dependency Troubleshooting",
    objective:
      "Diagnose setup issues across software repositories, language packages, and development SDKs.",
    environment: ["Git", "GitHub", "Python packages", "Robotics SDKs", "Node.js"],
    activities: [
      "Inspect repository structure and project dependencies",
      "Investigate Python package and SDK installation issues",
      "Review Git and GitHub operations during project work",
      "Configure development environments for software and robotics exploration",
    ],
    outcome:
      "The work includes setup and troubleshooting activity; individual fixes are not claimed unless recorded with a specific project.",
    status: "Ongoing practical troubleshooting",
  },
  {
    id: "database-backend",
    discipline: "Database and backend systems",
    title: "Database and Backend Architecture Investigation",
    objective:
      "Build familiarity with the design and review of relational data and backend application environments.",
    environment: ["PostgreSQL", "Prisma", "Docker Compose", "REST API architecture"],
    activities: [
      "Explore relational schema and entity-relationship design",
      "Review Prisma schemas and database environment configuration",
      "Inspect Docker Compose service definitions and database health checks",
      "Study development and test database separation safeguards",
    ],
    outcome:
      "This entry describes architecture and environment investigation, not production database ownership or deployment acceptance.",
    status: "Architecture study and project development",
  },
  {
    id: "hardware-peripherals",
    discipline: "Hardware and peripherals",
    title: "Hardware and Peripheral Configuration Investigations",
    objective:
      "Investigate practical setup and connectivity issues involving peripherals and engineering hardware.",
    environment: ["HP LaserJet M141w", "PC scanning workflow", "Embedded hardware"],
    activities: [
      "Explore printer-to-PC scanning configuration",
      "Investigate hardware connectivity and device setup",
      "Review electrical installation and embedded hardware architecture topics",
    ],
    outcome:
      "The source notes do not confirm a final resolution for every peripheral or hardware investigation.",
    status: "Investigation documented; outcomes vary",
  },
];
