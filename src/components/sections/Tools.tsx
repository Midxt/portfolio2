import { toolCategories } from '../../data/tools';
import { Link } from 'react-router-dom';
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
              <p className="chip">{category.stage}</p>
              <ul className="tag-list" aria-label={category.title}>
                {category.tools.map((tool) => (
                  <li key={tool} className="chip">
                    {tool}
                  </li>
                ))}
              </ul>
              {category.relatedProjects?.length ? (
                <div className="expertise-card__projects" aria-label={`Projects related to ${category.title}`}>
                  <span>Related work</span>
                  {category.relatedProjects.map((project) => (
                    <Link key={project.slug} to={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  ))}
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
