export interface ExperienceItem {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const experienceItems: ExperienceItem[] = [
  {
    id: 'tutoring',
    title: 'Teaching and Tutoring',
    summary:
      'Approximately 5–6 years of tutoring and teaching experience across academic subjects and foundational technical skills, with an emphasis on clear communication and problem-solving.',
    highlights: [
      'Mathematics',
      'Physics',
      'Chemistry',
      'Biology',
      'English',
      'Programming fundamentals',
      'HTML, CSS, and JavaScript',
      'SolidWorks and technical drawing',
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
];
