export interface ExperienceItem {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  period?: string;
  organization?: string;
}

export const experienceItems: ExperienceItem[] = [
  {
    id: 'tutoring',
    title: 'Technical Tutor and Educational Content Developer',
    summary:
      'Seven years of tutoring experience, supporting learners through clear explanations, structured study materials, presentations, online meetings, and messaging platforms.',
    highlights: [
      'Mathematics, Physics, Chemistry, Biology, English, and Civic Education',
      'Python, Computer Science, and Computer Programming',
      'HTML, CSS, and JavaScript',
      'SolidWorks and Technical Drawing',
      'Educational and study materials for computer-related courses',
      'Lesson preparation, practical demonstrations, and knowledge transfer',
    ],
  },
  {
    id: 'siwes',
    title: 'SIWES Engineering Placement',
    organization: 'Summit University Works Department',
    period: 'Nine weeks, starting 6 July 2026',
    summary:
      'Practical engineering experience through a nine-week SIWES placement at Summit University Offa under Kola Balogun College of AI and Digital Engineering.',
    highlights: [],
  },
  {
    id: 'electrical-solar',
    title: 'Electrical and Solar Engineering Experience',
    summary:
      'Practical exposure to electrical installation, maintenance, electrical safety, and solar and inverter design exercises.',
    highlights: [
      'Circuit breakers, switches, distribution boxes, multimeters, and drills',
      'Three-bedroom electrical plan',
      'Solar panel and inverter design exercises',
      'Electrical safety and fire-drill activities',
    ],
  },
  {
    id: 'systems-development',
    title: 'Technical Troubleshooting and Systems Work',
    summary:
      'Practical investigation across software environments, networking, devices, and backend development tools.',
    highlights: [
      'Windows, Linux, WSL2, and Ubuntu setup and troubleshooting',
      'Python environment configuration',
      'Git and GitHub repository operations',
      'Network diagnostics and SSH investigation',
      'PostgreSQL, Prisma, and Docker Compose development exposure',
      'Printer scanning configuration and hardware setup investigations',
    ],
  },
  {
    id: 'research-collaboration',
    title: 'Research and Technical Communication',
    summary:
      'Contributed to engineering research and communicated technical work through academic materials, reports, and presentations.',
    highlights: [
      'Second author and research contributor on a published mixed-mode solar dryer study',
      'Experimental comparison using potato and open-sun drying',
      'Research communication through technical reporting and presentation materials',
    ],
  },
  {
    id: 'document-engineering',
    title: 'Technical Documents and Peer Support',
    summary:
      'Prepared and formatted academic, institutional, and engineering documents, and supported peers with report structure and presentation materials.',
    highlights: [
      'Conference-template manuscript formatting',
      'Student handbook and workshop practice report formatting',
      'Peer support with SIWES report structure and defense slides',
      'Technical document production with LaTeX, Pandoc, and document libraries',
    ],
  },
];
