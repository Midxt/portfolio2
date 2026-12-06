import { toolCategories } from './tools';

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = toolCategories.map(({ id, title, tools }) => ({
  id,
  title,
  skills: tools,
}));
