export const contactInfo = {
  email: 'muhlawidr@gmail.com',
  whatsapp: '+2349157059830',
  whatsappDisplay: '+234 915 705 9830',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  /** Set to a Formspree endpoint (e.g. https://formspree.io/f/xxxxxx) to enable the form. */
  formEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined,
} as const;

export const collaborationPaths = [
  {
    id: 'technical',
    title: 'Technical Projects',
    description:
      'Software development, engineering exploration, and technology-related collaborations.',
  },
  {
    id: 'learning',
    title: 'Learning and Knowledge Sharing',
    description:
      'Tutoring, technical discussions, and educational opportunities.',
  },
  {
    id: 'professional',
    title: 'Professional Connections',
    description:
      'Networking, research discussions, and professional opportunities.',
  },
] as const;

export const isPlaceholderContact =
  contactInfo.email.includes('example.com') ||
  contactInfo.whatsapp.includes('000000');
