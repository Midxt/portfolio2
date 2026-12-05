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
      "I'm studying Computer Engineering at Summit University, Offa.",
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
      'I have experience tutoring subjects including mathematics, physics, chemistry, biology, English, and programming fundamentals.',
  },
  {
    id: 'technologies',
    question: 'What technologies do you work with?',
    answer:
      'My technical interests and experience include JavaScript, TypeScript, Python, React, SQL, SolidWorks, and engineering documentation.',
  },
];
