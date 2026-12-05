export interface LearningMilestone {
  id: string;
  title: string;
  description: string;
  area: string;
}

export const learningMilestones: LearningMilestone[] = [
  {
    id: 'software-practices',
    title: 'Stronger software engineering practices',
    description:
      'Improving structure, readability, and maintainability across personal and academic software work.',
    area: 'Software',
  },
  {
    id: 'js-ts',
    title: 'Modern JavaScript and TypeScript',
    description:
      'Deepening everyday fluency with contemporary language features and type-safe application development.',
    area: 'Software',
  },
  {
    id: 'react-apps',
    title: 'Practical React applications',
    description:
      'Building interfaces and application flows with React, focusing on clarity and responsive behaviour.',
    area: 'Frontend',
  },
  {
    id: 'python',
    title: 'Python programming capabilities',
    description:
      'Strengthening Python skills for scripting, exploration, and technical problem-solving.',
    area: 'Programming',
  },
  {
    id: 'embedded-iot',
    title: 'Embedded systems and IoT applications',
    description:
      'Exploring microcontroller concepts, sensing, and connected-device ideas through academic and personal study.',
    area: 'Embedded',
  },
  {
    id: 'robotics',
    title: 'Robotics development workflows',
    description:
      'Learning SDK setup, robot communication, and experimental programming patterns.',
    area: 'Robotics',
  },
  {
    id: 'cad',
    title: 'CAD modelling and engineering documentation',
    description:
      'Improving SolidWorks modelling, drawing quality, and documentation habits.',
    area: 'Engineering',
  },
  {
    id: 'ai-engineering',
    title: 'AI-assisted engineering solutions',
    description:
      'Exploring how intelligent tooling can support engineering analysis, selection, and development workflows.',
    area: 'AI',
  },
];
