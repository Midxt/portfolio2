import { useMemo, useState } from 'react';
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from '../../data/projects';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { cn } from '../../lib/utils';

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const image = project.images[0];

  return (
    <article className="project-card surface-card">
      <div className="project-card__media">
        {image ? (
          <img src={image.src} alt={image.alt} loading="lazy" />
        ) : (
          <div className="project-card__media-fallback">Project Concept</div>
        )}
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="chip chip--accent">{project.statusLabel}</span>
          <span className="chip">{project.category}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        <p>
          <strong>Problem:</strong> {project.problem}
        </p>
        <p>
          <strong>Contribution:</strong> {project.contribution}
        </p>
        <ul className="tag-list" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        {expanded ? (
          <div className="project-expand">
            <div>
              <h4>Focus areas</h4>
              <ul className="item-list">
                {project.focusAreas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Current stage</h4>
              <p>{project.statusLabel}</p>
            </div>
          </div>
        ) : null}

        <div className="project-card__actions">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? 'Hide details' : 'Quick details'}
          </Button>
          <Button to={`/projects/${project.slug}`} variant="ghost">
            Full project page
          </Button>
          {project.link ? (
            <Button href={project.link} target="_blank" rel="noreferrer" variant="ghost">
              Visit project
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
    () =>
      active === 'all'
        ? projects
        : projects.filter((project) => project.category === active),
    [active],
  );

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Featured work and explorations."
      description="A mix of conceptual platforms, academic development, and practical technical exploration — presented honestly by stage."
    >
      <div className="project-filters" role="tablist" aria-label="Filter projects">
        {projectCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={active === category.id}
            className={cn(
              'filter-btn',
              active === category.id && 'filter-btn--active',
            )}
            onClick={() => setActive(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {filtered.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.04}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
