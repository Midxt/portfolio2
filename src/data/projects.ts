export type ProjectCategory =
  | "software"
  | "embedded"
  | "engineering"
  | "robotics"
  | "research"
  | "documentation";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  status: string;
  focusAreas: string[];
  technologies: string[];
  visual:
    | "water"
    | "lpg"
    | "materials"
    | "cad"
    | "robotics"
    | "portfolio"
    | "companion"
    | "research"
    | "documents";
  images: { src: string; alt: string; caption: string }[];
  externalUrl?: string;
  objectives?: string[];
  approach?: string[];
  contribution?: string;
  constraints?: string[];
  nextSteps?: string[];
}

export const projectCategories: {
  id: ProjectCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "All Projects" },
  { id: "software", label: "Software Development" },
  { id: "embedded", label: "Embedded Systems" },
  { id: "engineering", label: "Engineering Design" },
  { id: "robotics", label: "Robotics" },
  { id: "research", label: "Research and Experiments" },
  { id: "documentation", label: "Documentation and Governance" },
];

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  software: "Software Development / Engineering Technology",
  embedded: "Embedded Systems & Microcontroller Programming",
  engineering: "Engineering Design & CAD",
  robotics: "Robotics & Software Exploration",
  research: "Technical Research & Experiments",
  documentation: "Documentation, Education & Governance",
};

export const projects: Project[] = [
  {
    id: "water-pump",
    slug: "smart-water-pump-automation-system",
    title: "Smart Water Pump Automation System",
    category: "embedded",
    description:
      "An embedded-system project exploring automated water-pump operation, water-level monitoring, and connected device monitoring.",
    status: "Prototype / testing",
    focusAreas: [
      "Embedded control",
      "Microcontroller-based automation",
      "Water-level monitoring",
      "Device status monitoring",
      "Connected-device communication",
    ],
    technologies: [
      "Microcontroller-based automation",
      "Water-level monitoring",
    ],
    visual: "water",
    images: [],
  },
  {
    id: "lpg-safety",
    slug: "smart-lpg-safety-monitoring",
    title: "Smart LPG Gas Safety and Consumption Monitoring System",
    category: "embedded",
    description:
      "An academic Computer Engineering project concept exploring how embedded systems and IoT technologies can support household LPG safety and consumption monitoring.",
    status: "Academic project concept / development",
    focusAreas: [
      "Embedded sensing",
      "Gas safety monitoring",
      "Sensor-based measurement",
      "IoT communication",
      "Consumption monitoring",
    ],
    technologies: ["Embedded systems", "IoT"],
    visual: "lpg",
    images: [],
  },
  {
    id: "material-selection",
    slug: "engineering-material-selection-platform",
    title: "AI-Powered Engineering Material Selection Platform",
    category: "software",
    description:
      "An engineering-focused platform concept designed to assist material selection using engineering requirements, material properties, and intelligent recommendation techniques.",
    status: "Project development",
    focusAreas: [
      "Engineering material properties",
      "Material selection criteria",
      "Multi-criteria decision-making",
      "AI-assisted recommendations",
      "Engineering data presentation",
    ],
    technologies: [],
    visual: "materials",
    images: [
      {
        src: "/images/projects/material-selector-recommendation-code.png",
        alt: "Python recommendation logic in the engineering material selection project.",
        caption: "Recommendation engine development workspace",
      },
    ],
  },
  {
    id: "solidworks-practice",
    slug: "solidworks-modelling-practice",
    title: "SolidWorks Modelling and Engineering Practice",
    category: "engineering",
    description:
      "Practical engineering design experience involving 3D part modelling, mechanical assemblies, technical drawings, and engineering documentation using CAD workflows.",
    status: "Practical learning and development",
    focusAreas: [
      "3D part modelling",
      "Mechanical assemblies",
      "Technical drawings",
      "Dimensioning and annotations",
      "Engineering visualisation",
      "Marine vessel model exploration",
      "Automotive frame design exploration",
      "Modular bunk framework modelling",
    ],
    technologies: ["SolidWorks"],
    visual: "cad",
    images: [
      {
        src: "/images/projects/solidworks-pcb.png",
        alt: "SolidWorks model of a PCB with electronic components",
        caption: "SolidWorks PCB model",
      },
      {
        src: "/images/projects/solidworks-battery-holder.png",
        alt: "SolidWorks model of a battery holder component",
        caption: "SolidWorks battery-holder model",
      },
    ],
  },
  {
    id: "kicad-pcb-design",
    slug: "kicad-pcb-design-exploration",
    title: "KiCad Electronics and PCB Design Exploration",
    category: "engineering",
    description:
      "Electronics design work exploring schematic capture and PCB layout for microcontroller-based automation. The supplied notes describe KiCad and ATmega328P work; fabrication and physical testing are not confirmed.",
    status: "Design exploration; board fabrication and testing not confirmed",
    focusAreas: [
      "Electronics schematic capture",
      "Component and footprint selection",
      "PCB layout and routing",
      "Microcontroller-based automation",
      "Separating logic and switching areas in a design",
    ],
    technologies: ["KiCad", "ATmega328P"],
    visual: "cad",
    images: [],
    constraints: [
      "No schematic, board render, fabrication files, or physical assembly evidence is included in the current portfolio assets.",
    ],
    nextSteps: ["Add a redacted schematic or board render when available."],
  },
  {
    id: "robotics-sdk",
    slug: "robotics-programming-sdk-exploration",
    title: "Robotics Programming and SDK Exploration",
    category: "robotics",
    description:
      "Technical exploration of robotics programming using Python, robotics SDKs, Linux development environments, and communication with a physical quadruped robot.",
    status: "Learning and technical exploration",
    focusAreas: [
      "Python programming",
      "Robotics SDK setup",
      "Linux development",
      "Robot communication",
      "Robotics experimentation",
    ],
    technologies: ["Python", "Robotics SDKs", "Linux"],
    visual: "robotics",
    images: [
      {
        src: "/images/projects/unitree-go2-development-workspace.png",
        alt: "Python development workspace for SDK-based quadruped-robot exploration.",
        caption: "Robotics programming development workspace",
      },
    ],
  },
  {
    id: "portfolio-website",
    slug: "personal-portfolio-website",
    title: "Portfolio Website Design and Development",
    category: "software",
    description:
      "A responsive React and TypeScript portfolio that presents software, embedded systems, engineering design, and technical learning through project filters and detailed case-study pages.",
    status: "Active development",
    focusAreas: [
      "Responsive interface design",
      "Project content architecture",
      "Accessible category filtering",
      "Theme-aware styling",
    ],
    technologies: ["React", "TypeScript", "Vite", "CSS"],
    visual: "portfolio",
    images: [],
  },
  {
    id: "islamic-companion",
    slug: "islamic-companion",
    title: "Islamic Companion",
    category: "software",
    description:
      "A software design project shared through the supplied GitHub repository.",
    status: "Development stage not specified",
    focusAreas: [],
    technologies: [],
    visual: "companion",
    images: [],
    externalUrl: "https://github.com/lloydsxt-debug/Islamic_Companion",
  },
  {
    id: "bth-world",
    slug: "bth-world-platform",
    title: "BTH WORLD — Bayaan Tech Hub",
    category: "software",
    description:
      "An ongoing multi-service digital platform intended to bring learning, student services, project development, startup support, business services, and community features into one ecosystem.",
    status: "Ongoing development",
    focusAreas: [
      "Multi-service platform architecture",
      "Frontend application development",
      "API-first system design",
      "Authentication and user management",
      "Database architecture",
      "Subscription and entitlement planning",
    ],
    technologies: ["React", "TypeScript"],
    visual: "portfolio",
    images: [],
    objectives: [
      "Bring related digital services into a unified product experience.",
      "Build a maintainable foundation that can support future services.",
    ],
    approach: [
      "Develop the interface and information architecture in React and TypeScript.",
      "Plan the backend around APIs, identity, data, and service boundaries.",
    ],
    contribution:
      "Contributed to frontend implementation and architecture work across the platform.",
    constraints: [
      "Backend, subscription, and payment plans are not presented as completed deployments.",
    ],
    nextSteps: [
      "Continue platform development and validate planned integrations.",
    ],
  },
  {
    id: "suesa-platform",
    slug: "suesa-digital-platform",
    title: "SUESA Digital Platform",
    category: "software",
    description:
      "A proposed digital platform for the Summit University Engineering Students Association, covering student-facing information, learning, submissions, and association services.",
    status:
      "Concept and development; feature scope and deployment need confirmation",
    focusAreas: [
      "Student and instructor experiences",
      "Learning and submission workflows",
      "Notifications and student resources",
      "Frontend information architecture",
      "Backend planning",
    ],
    technologies: ["React", "TypeScript", "Supabase planning"],
    visual: "portfolio",
    images: [],
    objectives: [
      "Explore a digital home for engineering student resources and services.",
    ],
    constraints: [
      "The available source descriptions differ on the implemented feature set and deployment status.",
    ],
    nextSteps: ["Confirm the shipped feature scope and current public URL."],
  },
  {
    id: "solar-dryer-research",
    slug: "mixed-mode-solar-dryer-research",
    title: "Mixed-Mode Solar Dryer Research",
    category: "research",
    description:
      "A conference paper and presentation examining a mixed-mode solar dryer, using potato as the test specimen. Prepared for the 4th KU8+ International Conference in collaboration with the Department of Mathematical Sciences.",
    status:
      "Research paper and presentation prepared; publication details not supplied",
    focusAreas: [
      "Renewable energy research",
      "Solar drying",
      "Experimental study planning",
      "Academic writing and presentation",
    ],
    technologies: ["PowerPoint", "Academic paper preparation"],
    visual: "research",
    images: [],
    contribution:
      "Co-authored the paper and prepared a conference presentation with J. E. Olubusade.",
    constraints: [
      "No efficiency, drying-time, or other experimental result is included because the figures were not supplied.",
    ],
    nextSteps: ["Add verified charts or public paper details when available."],
  },
  {
    id: "security-proposal",
    slug: "security-emergency-response-proposal",
    title: "Security and Emergency Response Proposal",
    category: "documentation",
    description:
      "A government-facing proposal for a national smart security and emergency-response platform, prepared as a 23-slide pitch deck under a public-private partnership framework.",
    status:
      "Proposal work completed; detailed materials withheld pending release clearance",
    focusAreas: [
      "Technical proposal development",
      "Smart security and emergency response",
      "Public-private partnership presentation",
      "Stakeholder-facing communication",
    ],
    technologies: ["PowerPoint"],
    visual: "documents",
    images: [],
    contribution: "Prepared and structured proposal presentation materials.",
    constraints: [
      "Client identity, implementation specifics, and slide images are not shown while public-release clearance is unconfirmed.",
    ],
  },
  {
    id: "suesa-governance",
    slug: "suesa-governance-documentation",
    title: "SUESA Governance Documentation",
    category: "documentation",
    description:
      "Governance documentation for the Summit University Engineering Students Association, including contribution to its constitution and ongoing work on Version 3.0.",
    status: "Version 3.0 in progress",
    focusAreas: [
      "Association governance",
      "Financial controls",
      "Disciplinary frameworks",
      "Leadership transition procedures",
      "Institutional documentation",
    ],
    technologies: ["Word processing", "Document engineering"],
    visual: "documents",
    images: [],
    contribution:
      "Contributed to the association constitution and documentation work; an exact title and dates are not recorded here.",
    nextSteps: [
      "Add a redacted cover or sample page if approved for public display.",
    ],
  },
  {
    id: "metaheuristics-coursework",
    slug: "metaheuristic-algorithms-coursework",
    title: "Metaheuristic Algorithms Coursework",
    category: "research",
    description:
      "Group coursework comparing Genetic Algorithms, Simulated Annealing, Tabu Search, Particle Swarm Optimization, and Ant Colony Optimization on scheduling, N-Queens, and travelling-salesperson problems.",
    status: "Coursework notebooks, reports, and presentation materials",
    focusAreas: [
      "Optimization methods",
      "Algorithm comparison",
      "Permutation Flow-Shop Scheduling",
      "N-Queens",
      "Travelling Salesperson Problem",
    ],
    technologies: ["Python", "Jupyter Notebook"],
    visual: "research",
    images: [],
    objectives: [
      "Compare how several metaheuristic approaches address classic optimization problems.",
    ],
    approach: [
      "Implement and run algorithms in notebooks, then report on the experiments.",
      "Prepare written reports and presentation materials for group coursework.",
    ],
    constraints: ["No comparative performance metrics are published here."],
    nextSteps: [
      "Add verified plots or result tables from the executed notebooks.",
    ],
  },
  {
    id: "engineering-learning-resources",
    slug: "engineering-learning-resources",
    title: "Engineering Course Learning Resources",
    category: "documentation",
    description:
      "A collection of structured study and teaching resources across engineering materials, engineering mathematics, and strength of materials.",
    status: "Course resources developed over time",
    focusAreas: [
      "GET 202 — Introduction to Engineering Materials",
      "GET 210 — Engineering Mathematics II",
      "SUN-GET 228 — Strength of Materials",
      "Structural truss analysis",
      "Technical diagrams and worked examples",
    ],
    technologies: ["LaTeX", "SVG", "Microsoft Word"],
    visual: "documents",
    images: [],
    contribution:
      "Prepared worked solutions and learning material, including diagrams and structured explanations.",
    nextSteps: ["Add redacted sample pages and a verified truss diagram."],
  },
  {
    id: "webgl-wallpaper",
    slug: "webgl-solar-position-wallpaper",
    title: "Photorealistic WebGL Live Wallpaper",
    category: "software",
    description:
      "A creative-coding project for Lively Wallpaper that explores a Lagos mangrove scene, changing sky conditions, and solar position through WebGL and GLSL.",
    status: "Iterative graphics exploration",
    focusAreas: [
      "WebGL graphics",
      "GLSL shader development",
      "Atmospheric scattering exploration",
      "Solar-position algorithms",
      "Time-of-day scene rendering",
    ],
    technologies: ["WebGL", "GLSL", "Lively Wallpaper"],
    visual: "research",
    images: [],
    constraints: [
      "No screenshots or performance figures are supplied in the current portfolio assets.",
    ],
    nextSteps: [
      "Add representative dawn, daytime, sunset, and night captures.",
    ],
  },
  {
    id: "academic-document-engineering",
    slug: "academic-document-engineering",
    title: "Academic Document Engineering and Formatting",
    category: "documentation",
    description:
      "Technical document work spanning academic manuscript formatting, institutional materials, workshop practice reports, and peer support with report and presentation structure.",
    status: "Document and presentation work",
    focusAreas: [
      "Conference template formatting",
      "Student handbook formatting",
      "Workshop practice reporting",
      "SIWES report structure and defense slides",
      "Privacy-conscious document cleanup",
    ],
    technologies: [
      "python-docx",
      "Pandoc",
      "Node.js docx",
      "XML editing",
      "LaTeX",
    ],
    visual: "documents",
    images: [],
    contribution:
      "Prepared and reformatted technical documents and supported peers with document structure and slide preparation.",
    constraints: [
      "Examples containing personal or institutional data are not included.",
    ],
  },
  {
    id: "electrical-solar-design",
    slug: "electrical-and-solar-design-exercises",
    title: "Electrical and Solar System Design Exercises",
    category: "engineering",
    description:
      "Academic and practical design exercises in building electrical layouts, distribution and protection, solar panels, and inverter systems.",
    status: "Academic and practical exercises",
    focusAreas: [
      "Three-bedroom building electrical plan",
      "Electrical layout interpretation",
      "Distribution systems",
      "Breakers and protective devices",
      "Solar panels and inverter-system exercises",
      "Electrical installation documentation",
    ],
    technologies: [
      "Electrical installation planning",
      "Solar system design exercises",
    ],
    visual: "cad",
    images: [],
    nextSteps: ["Add verified, redacted layouts or diagrams when available."],
  },
  {
    id: "hadith-desktop-app",
    slug: "daily-hadith-desktop-application",
    title: "Daily Hadith Desktop Application",
    category: "software",
    description:
      "A desktop software project for presenting daily Hadith content through a focused reading interface.",
    status:
      "Desktop application development; implementation details need confirmation",
    focusAreas: [
      "Daily content presentation",
      "Reading interface design",
      "Local application startup",
      "Content caching exploration",
    ],
    technologies: [],
    visual: "companion",
    images: [],
    constraints: [
      "The source description does not identify the application framework or provide a public build.",
    ],
    nextSteps: [
      "Confirm the framework, current status, and whether a public demo is available.",
    ],
  },
  {
    id: "entrepreneurship-presentation",
    slug: "entrepreneurship-in-nigeria-presentation",
    title: "Entrepreneurship in Nigeria Group Presentation",
    category: "documentation",
    description:
      "A group presentation exploring entrepreneurship in Nigeria through a business profile and a liquid-soap product concept.",
    status: "Course presentation and supporting written material",
    focusAreas: [
      "Entrepreneurship case study",
      "Group presentation planning",
      "Product concept communication",
      "Supporting written document",
    ],
    technologies: ["PDF presentation"],
    visual: "documents",
    images: [],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
