export interface Certification {
  title: string;
  issuer: string;
  year?: string;
  url?: string;
}

export interface Award {
  title: string;
  organization: string;
  year?: string;
  context?: string;
  url?: string;
}

export const certifications: Certification[] = [
  {
    title: 'Critical Thinking in the AI Era',
    issuer: 'HP LIFE',
    year: '2026',
    url: '/certificates/hp-life-critical-thinking-in-the-ai-era.pdf',
  },
  {
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE',
    year: '2026',
    url: '/certificates/hp-life-data-science-analytics.pdf',
  },
];

export const awards: Award[] = [
  {
    title: 'Certificate of Commendation',
    organization: '4th KU8+ International Conference, Summit University Offa',
    year: '2026',
    context: 'Recognized for contributions to the conference as a Technical Assistant.',
    url: '/certificates/ku8-2026-certificate-of-commendation.pdf',
  },
];
