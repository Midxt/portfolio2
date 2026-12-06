export interface PortfolioPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  description?: string;
}

export const aboutPhotos = {
  personal: {
    src: '/images/about/about-personal-portrait.jpeg',
    alt: 'Muhammed Lawal Idris seated in a lecture hall wearing traditional attire.',
    width: 810,
    height: 1080,
    title: 'Beyond Engineering',
  },
  robotics: {
    src: '/images/about/about-robotics-engineering.jpeg',
    alt: 'Muhammed using a handheld controller beside two quadruped robots outdoors.',
    width: 960,
    height: 1280,
    title: 'Exploring Robotics and Intelligent Systems',
  },
} satisfies Record<string, PortfolioPhoto>;

export const tutoringPhotos: PortfolioPhoto[] = [
  {
    src: '/images/tutoring/tutoring-classroom-session.jpeg',
    alt: 'Muhammed speaking with students seated together during a classroom lesson.',
    width: 1080,
    height: 810,
    title: 'Classroom Teaching',
    description: 'Interactive classroom learning and student engagement.',
  },
  {
    src: '/images/tutoring/tutoring-robotics-demonstration.jpeg',
    alt: 'Muhammed and a student standing beside a quadruped robot during an outdoor demonstration.',
    width: 1280,
    height: 720,
    title: 'Robotics Demonstration',
    description: 'Introducing students to real-world robotics through hands-on demonstrations.',
  },
  {
    src: '/images/tutoring/tutoring-practical-robotics.jpeg',
    alt: 'Students gathered around Muhammed and a laptop during practical robotics training outdoors.',
    width: 810,
    height: 1080,
    title: 'Practical Training & Mentorship',
    description: 'Guiding students through practical robotics activities and technical exploration.',
  },
];
