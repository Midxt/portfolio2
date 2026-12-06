export interface InterestArea {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: "sparkles" | "cpu" | "bot" | "layers" | "drafting";
}

export const interestAreas: InterestArea[] = [
  {
    id: "ai",
    title: "Artificial Intelligence and Intelligent Systems",
    description:
      "Exploring how intelligent systems can support practical decision-making and engineering workflows.",
    items: [
      "AI-assisted applications",
      "Intelligent recommendation systems",
      "Practical applications of machine learning",
      "AI integration into engineering workflows",
      "Data-driven decision-making",
    ],
    icon: "sparkles",
  },
  {
    id: "embedded",
    title: "Embedded Systems and IoT",
    description:
      "Learning how sensors, microcontrollers, and connected devices interact in real-world monitoring and automation contexts.",
    items: [
      "Microcontroller-based systems",
      "Sensor integration",
      "Hardware-software interaction",
      "Real-time monitoring",
      "Connected devices and automation",
    ],
    icon: "cpu",
  },
  {
    id: "robotics",
    title: "Robotics and Automation",
    description:
      "Developing familiarity with robot programming, communication, and experimental automation workflows.",
    items: [
      "Robot programming",
      "Robotics SDK exploration",
      "Python-based robotics development",
      "Robot communication",
      "Autonomous systems",
    ],
    icon: "bot",
  },
  {
    id: "software",
    title: "Software Engineering",
    description:
      "Building maintainable applications with attention to structure, interfaces, and practical implementation.",
    items: [
      "Modern frontend development",
      "Application architecture",
      "API integration",
      "Database-driven applications",
      "Maintainable software development",
    ],
    icon: "layers",
  },
  {
    id: "design",
    title: "Engineering Design",
    description:
      "Using CAD and visualisation tools to explore mechanical ideas and communicate engineering intent.",
    items: [
      "Computer-aided design",
      "Mechanical modelling",
      "Engineering visualisation",
      "Technical drawings",
      "Engineering problem-solving",
    ],
    icon: "drafting",
  },
  {
    id: "materials-and-research",
    title: "Materials Science and Engineering Research",
    description:
      "Exploring how experimental research and structured material data can support engineering decisions.",
    items: [
      "Engineering material properties",
      "Material selection methods",
      "Renewable energy research",
      "Optimization coursework",
      "Evidence-based technical communication",
    ],
    icon: "sparkles",
  },
  {
    id: "technical-communication",
    title: "Technical Education and Documentation",
    description:
      "Making engineering ideas easier to learn, review, and use through well-structured documents and learning resources.",
    items: [
      "Engineering course resources",
      "Academic and institutional documents",
      "Governance documentation",
      "Technical proposals and presentations",
      "Peer learning and tutoring",
    ],
    icon: "layers",
  },
];
