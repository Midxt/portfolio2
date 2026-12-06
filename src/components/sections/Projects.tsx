import { useMemo, useState } from 'react';
import { projectCategories, projectCategoryLabels, projects, type Project, type ProjectCategory } from '../../data/projects';
import { Button } from '../ui/Button';
import { ProjectVisual } from '../ui/ProjectVisual';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { cn } from '../../lib/utils';

function ProjectCard({ project }: { project: Project }) {
  const image = project.images[0];

  return (
    <article className="project-card surface-card">
      <div className={cn('project-card__media', !image && 'project-card__media--illustrative')}>
        {image ? (
          <img src={image.src} alt={image.alt} loading="lazy" />
        ) : (
          <ProjectVisual visual={project.visual} />
        )}
      </div>
      <div className="project-card__body">
        {image ? <p className="project-card__visual-caption">{image.caption}</p> : null}
        <div className="project-card__meta">
          <span className="chip chip--accent">{projectCategoryLabels[project.category]}</span>
          <span className="chip">{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.technologies.length > 0 ? (
          <ul className="tag-list" aria-label="Technologies and tools">
            {project.technologies.map((technology) => (
              <li key={technology} className="chip">{technology}</li>
            ))}
          </ul>
        ) : null}
        <div className="project-card__actions">
          <Button to={`/projects/${project.slug}`} variant="secondary">
            View project details
          </Button>
          {project.externalUrl ? (
            <Button href={project.externalUrl} target="_blank" rel="noreferrer" variant="ghost">
              GitHub repository
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [active, setActive] = useState<ProjectCategory | 'all'>('all');
  const filtered = useMemo(
    () => active === 'all' ? projects : projects.filter((project) => project.category === active),
    [active],
  );

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected projects and technical explorations."
      description="A view of the connected work I’m exploring across software, embedded systems, engineering design, and robotics. Project stages are labelled clearly."
    >
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {projectCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={active === category.id}
            className={cn('filter-btn', active === category.id && 'filter-btn--active')}
            onClick={() => setActive(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid-2 project-grid" aria-live="polite">
        {filtered.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.04}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
