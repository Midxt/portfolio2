export interface ExperienceItem {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const experienceItems: ExperienceItem[] = [
  {
    id: 'tutoring',
    title: 'Teaching and Knowledge Sharing',
    summary:
      'Alongside my technical development, I have several years of tutoring and teaching experience, helping learners understand academic and technical subjects.',
    highlights: [
      'Mathematics',
      'Physics',
      'Chemistry',
      'Biology',
      'English',
      'Programming fundamentals',
      'HTML, CSS, and JavaScript',
      'SolidWorks and technical drawing',
      'Introduction to Engineering Materials study resources',
      'Engineering Mathematics II walkthroughs',
      'Strength of Materials learning support',
      'LaTeX typesetting and technical diagrams',
      'Explaining difficult concepts',
      'Structured learning',
      'Communication and mentoring',
      'Knowledge sharing',
    ],
  },
  {
    id: 'development',
    title: 'Continuous Technical Development',
    summary:
      'Ongoing practical development across software, engineering design, robotics, research, and modern development tools — approached as continuous learning rather than fixed job titles.',
    highlights: [
      'Software development practice',
      'Engineering design exploration',
      'Robotics programming',
      'Research and documentation',
      'Learning modern development tools',
    ],
  },
  {
    id: 'suesa-governance',
    title: 'SUESA Leadership and Governance Documentation',
    summary:
      'Contributed to Summit University Engineering Students Association governance documentation and student-facing planning, including ongoing work on the association constitution.',
    highlights: [
      'Contributed to Constitution Version 2.0 and related governance materials',
      'Constitution Version 3.0 is in progress',
      'Documentation areas include financial controls, discipline, and leadership transitions',
      'Association communications and engineering student activities',
    ],
  },
  {
    id: 'research-collaboration',
    title: 'Academic Research and Technical Communication',
    summary:
      'Collaborated on technical research and communicated engineering topics through conference materials, reports, and presentations.',
    highlights: [
      'Co-authored mixed-mode solar dryer research using potato as the test specimen',
      'Prepared a paper and presentation for the 4th KU8+ International Conference',
      'Worked with collaborators connected to Summit University’s Department of Mathematical Sciences',
      'Specific experimental metrics have not been supplied for publication',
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
      'Privacy-conscious editing and technical document production',
    ],
  },
];
