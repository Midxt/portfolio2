export const contactInfo = {
  email: 'muhlawidr@gmail.com',
  whatsapp: '+2349157059830',
  whatsappDisplay: '+234 915 705 9830',
  github: 'https://github.com/Midxt',
  linkedin: 'https://www.linkedin.com/in/muhammed-lawal-idris-259938342/',
  /** Optional environment override for the public Formspree submission URL. */
  formEndpoint:
    import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || 'https://formspree.io/f/mqalarrg',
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
