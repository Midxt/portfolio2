export interface OrbitalArea {
  id: string;
  name: string;
  description: string;
  symbol: string;
  color: string;
  /** Decorative spacing only; it does not represent proficiency. */
  radius: number;
  inclination: [number, number, number];
  speed: number;
  phase: number;
  status: string;
  skills: string[];
  technologies: string[];
  projects: { title: string; slug: string; description: string }[];
  exploring: boolean;
}

export const orbitalAreas: OrbitalArea[] = [
  {
    id: "software",
    name: "Software Development",
    description:
      "Building software applications, web interfaces, and digital solutions.",
    symbol: "</>",
    color: "#4f8cff",
    radius: 2.55,
    inclination: [0.24, 0.16, 0.08],
    speed: 0.16,
    phase: 0.2,
    status: "Active development",
    skills: [
      "Web interfaces",
      "Application design",
      "API and data architecture",
      "Software documentation",
    ],
    technologies: [
      "JavaScript",
      "TypeScript",
      "Python",
      "HTML",
      "CSS",
      "React",
      "SQL",
    ],
    projects: [
      {
        title: "BTH WORLD — Bayaan Tech Hub",
        slug: "bth-world-platform",
        description:
          "An ongoing multi-service platform for learning, student services, project development, and community features.",
      },
      {
        title: "SUESA Digital Platform",
        slug: "suesa-digital-platform",
        description:
          "A proposed student platform; feature scope and deployment status require confirmation.",
      },
      {
        title: "Portfolio Website Design and Development",
        slug: "personal-portfolio-website",
        description:
          "A responsive portfolio for presenting projects and technical work.",
      },
      {
        title: "Islamic Companion",
        slug: "islamic-companion",
        description:
          "A software design project shared through its public repository.",
      },
      {
        title: "AI-Powered Engineering Material Selection Platform",
        slug: "engineering-material-selection-platform",
        description: "An engineering material selection platform concept.",
      },
      {
        title: "Photorealistic WebGL Live Wallpaper",
        slug: "webgl-solar-position-wallpaper",
        description:
          "A creative-coding project exploring WebGL graphics and solar position.",
      },
    ],
    exploring: false,
  },
  {
    id: "embedded",
    name: "Embedded Systems",
    description:
      "Exploring software and electronics through microcontroller programming, automation, and connected systems.",
    symbol: "MCU",
    color: "#32c7b3",
    radius: 3.05,
    inclination: [1.02, 0.4, 0.3],
    speed: -0.12,
    phase: 1.8,
    status: "Developing",
    skills: [
      "Microcontroller programming",
      "Embedded system development",
      "Sensor-based monitoring",
      "Device control and automation",
      "IoT exploration",
    ],
    technologies: [],
    projects: [
      {
        title: "Smart Water Pump Automation System",
        slug: "smart-water-pump-automation-system",
        description:
          "An embedded-system project exploring automated water-pump operation, water-level monitoring, and connected device monitoring.",
      },
      {
        title: "Smart LPG Gas Safety and Consumption Monitoring System",
        slug: "smart-lpg-safety-monitoring",
        description:
          "An academic embedded-system concept for household LPG safety and consumption monitoring.",
      },
    ],
    exploring: false,
  },
  {
    id: "design",
    name: "Engineering Design",
    description:
      "Applying engineering principles to 3D modelling, mechanical design, and technical representation.",
    symbol: "CAD",
    color: "#e6a543",
    radius: 3.35,
    inclination: [-0.58, 0.92, 1.2],
    speed: 0.1,
    phase: 3.55,
    status: "Practical learning and development",
    skills: [
      "3D part modelling",
      "Mechanical assemblies",
      "Engineering drawings",
      "Dimensioning and annotations",
      "Electrical layout exercises",
    ],
    technologies: ["SolidWorks", "KiCad"],
    projects: [
      {
        title: "SolidWorks Modelling and Engineering Practice",
        slug: "solidworks-modelling-practice",
        description:
          "CAD practice across parts, assemblies, technical drawings, and documentation.",
      },
      {
        title: "Electrical and Solar System Design Exercises",
        slug: "electrical-and-solar-design-exercises",
        description:
          "Academic and practical exercises in electrical layouts and solar-system design.",
      },
    ],
    exploring: false,
  },
  {
    id: "robotics",
    name: "Robotics",
    description:
      "Exploring robotics programming, robot software development, and the integration of software with physical robotic systems.",
    symbol: "BOT",
    color: "#a78bfa",
    radius: 3.7,
    inclination: [1.42, -0.68, 0.88],
    speed: -0.075,
    phase: 4.95,
    status: "Practical exploration and learning",
    skills: [
      "Python robotics programming",
      "Robotics SDK exploration",
      "Robot communication investigation",
      "Software-controlled robotic systems",
    ],
    technologies: ["Python", "Unitree SDK2", "Linux", "WSL2"],
    projects: [
      {
        title: "Robotics Programming and SDK Exploration",
        slug: "robotics-programming-sdk-exploration",
        description:
          "Learning and technical exploration with Python, robotics SDKs, Linux, and a quadruped robot.",
      },
    ],
    exploring: true,
  },
  {
    id: "research",
    name: "Research and Technical Communication",
    description:
      "Investigating technical problems, exploring solutions, and communicating engineering knowledge.",
    symbol: "R&D",
    color: "#42c8e4",
    radius: 3.45,
    inclination: [0.52, 1.18, -0.78],
    speed: 0.085,
    phase: 2.5,
    status: "Ongoing learning and research",
    skills: [
      "Technical research",
      "Engineering documentation",
      "Technical report writing",
      "Research presentations",
      "AI-assisted engineering workflows",
    ],
    technologies: ["Python", "Jupyter Notebook", "LaTeX"],
    projects: [
      {
        title: "Mixed-Mode Solar Dryer Research",
        slug: "mixed-mode-solar-dryer-research",
        description:
          "A conference paper and presentation about a mixed-mode solar dryer using potato as the test specimen.",
      },
      {
        title: "Metaheuristic Algorithms Coursework",
        slug: "metaheuristic-algorithms-coursework",
        description:
          "Coursework comparing optimization algorithms on scheduling, N-Queens, and travelling-salesperson problems.",
      },
      {
        title: "Academic Document Engineering and Formatting",
        slug: "academic-document-engineering",
        description:
          "Technical document formatting, academic materials, and peer support.",
      },
    ],
    exploring: true,
  },
];
