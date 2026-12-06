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
];
