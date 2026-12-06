import { toolCategories } from '../../data/tools';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Tools() {
  return (
    <Section
      id="tools"
      eyebrow="Technical toolkit"
      title="Technologies and Tools"
      description="Languages, frameworks, technologies, and engineering tools I work with and continue to develop."
    >
      <div className="grid-2">
        {toolCategories.map((category, index) => (
          <Reveal key={category.id} delay={index * 0.04}>
            <article className="tool-card surface-card">
              <h3>{category.title}</h3>
              <ul className="tag-list" aria-label={category.title}>
                {category.tools.map((tool) => (
                  <li key={tool} className="chip">
                    {tool}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
