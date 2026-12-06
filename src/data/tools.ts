export interface ToolCategory {
  id: string;
  title: string;
  tools: string[];
}

export const toolCategories: ToolCategory[] = [
  { id: 'programming-languages', title: 'Programming Languages', tools: ['JavaScript', 'TypeScript', 'Python'] },
  { id: 'web-technologies', title: 'Web Technologies', tools: ['HTML', 'CSS'] },
  { id: 'frameworks-libraries', title: 'Frameworks and Libraries', tools: ['React'] },
  { id: 'database-query', title: 'Database and Query Technologies', tools: ['SQL'] },
  { id: 'engineering-software', title: 'Engineering Software', tools: ['SolidWorks'] },
  { id: 'embedded-development', title: 'Embedded Development', tools: ['Microcontroller programming'] },
];
