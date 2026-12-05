import { toolCategories } from '../../data/tools';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Tools() {
  return (
    <Section
      id="tools"
      eyebrow="Toolkit"
      title="Tools and technologies I work with."
      description="A practical set of development, engineering, documentation, and research tools I use or actively explore."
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
