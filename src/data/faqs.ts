export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: 'study',
    question: 'What do you study?',
    answer:
      "I'm a 300 Level Computer Engineering student at Summit University Offa, Kola Balogun College of AI and Digital Engineering. I expect to graduate in 2029.",
  },
  {
    id: 'interests',
    question: 'What areas of technology interest you?',
    answer:
      'My interests include software development, artificial intelligence, embedded systems, robotics, IoT, and engineering design.',
  },
  {
    id: 'collaborations',
    question: 'Are you available for collaborations?',
    answer:
      "I'm interested in meaningful technical collaborations, learning opportunities, and projects that offer opportunities to develop practical solutions.",
  },
  {
    id: 'tutoring',
    question: 'Do you offer tutoring?',
    answer:
      'I have seven years of tutoring experience across academic subjects, programming, web development, SolidWorks, and technical drawing.',
  },
  {
    id: 'technologies',
    question: 'What technologies do you work with?',
    answer:
      'My technical interests and experience include JavaScript, TypeScript, Python, React, SQL, SolidWorks, and engineering documentation.',
  },
];
