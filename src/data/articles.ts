export interface ArticleTopic {
  id: string;
  title: string;
  status: 'planned';
}

/** Placeholder topics for future notes. None are published yet. */
export const plannedArticles: ArticleTopic[] = [
  {
    id: 'embedded-intro',
    title: 'Understanding embedded systems',
    status: 'planned',
  },
  {
    id: 'robotics-python',
    title: 'Introduction to robotics programming with Python',
    status: 'planned',
  },
  {
    id: 'solidworks-design',
    title: 'Engineering design using SolidWorks',
    status: 'planned',
  },
  {
    id: 'iot-applications',
    title: 'Practical applications of IoT',
    status: 'planned',
  },
  {
    id: 'responsive-web',
    title: 'Building responsive web applications',
    status: 'planned',
  },
  {
    id: 'software-ce',
    title: 'The relationship between software and computer engineering',
    status: 'planned',
  },
];
