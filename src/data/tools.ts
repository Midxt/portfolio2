export interface ToolCategory {
  id: string;
  title: string;
  tools: string[];
}

export const toolCategories: ToolCategory[] = [
  {
    id: 'development',
    title: 'Development',
    tools: [
      'Visual Studio Code',
      'Git and GitHub',
      'React',
      'TypeScript',
      'JavaScript',
      'Python',
    ],
  },
  {
    id: 'engineering',
    title: 'Engineering and Design',
    tools: ['SolidWorks', 'CAD tools', 'Engineering drawing tools'],
  },
  {
    id: 'documentation',
    title: 'Documentation and Productivity',
    tools: [
      'Microsoft Word',
      'Microsoft PowerPoint',
      'Microsoft Excel',
      'Technical documentation and typesetting tools',
    ],
  },
  {
    id: 'research',
    title: 'Research and Exploration',
    tools: [
      'Technical research tools',
      'AI-assisted development tools',
      'Engineering reference resources',
    ],
  },
];
