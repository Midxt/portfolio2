import { ArrowLeft } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getProjectBySlug, projectCategoryLabels } from '../data/projects';
import { Button } from '../components/ui/Button';
import { ProjectVisual } from '../components/ui/ProjectVisual';
import { Reveal } from '../components/ui/Reveal';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <div className="project-detail">
      <div className="container">
        <Reveal>
          <Link to="/projects" className="btn btn--ghost project-detail__back">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to projects
          </Link>

          <header className="project-detail__hero surface-card">
            <div className="project-detail__intro">
              <p className="eyebrow">Project case study</p>
              <h1 className="project-detail__title">{project.title}</h1>
              <div className="project-card__meta">
                <span className="chip chip--accent">{projectCategoryLabels[project.category]}</span>
                <span className="chip">{project.status}</span>
              </div>
            </div>
            <div className="project-detail__visuals">
              {project.images.length > 0 ? (
                project.images.map((image) => (
                  <figure className="project-detail__figure" key={image.src}>
                    <img src={image.src} alt={image.alt} loading="lazy" />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))
              ) : (
                <ProjectVisual visual={project.visual} />
              )}
            </div>
          </header>
        </Reveal>

        <div className="grid-2 project-detail__sections">
          <Reveal>
            <article className="detail-block surface-card">
              <h2>Project overview</h2>
              <p>{project.description}</p>
            </article>
          </Reveal>
          <Reveal delay={0.04}>
            <article className="detail-block surface-card">
              <h2>Areas explored</h2>
              <ul className="item-list">
                {project.focusAreas.map((area) => <li key={area}>{area}</li>)}
              </ul>
            </article>
          </Reveal>
          {project.technologies.length > 0 ? (
            <Reveal>
              <article className="detail-block surface-card">
                <h2>Technologies and tools</h2>
                <ul className="tag-list" aria-label="Technologies and tools">
                  {project.technologies.map((technology) => (
                    <li key={technology} className="chip">{technology}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ) : null}
          {project.objectives?.length ? (
            <Reveal>
              <article className="detail-block surface-card">
                <h2>Objectives</h2>
                <ul className="item-list">
                  {project.objectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ) : null}
          {project.approach?.length ? (
            <Reveal>
              <article className="detail-block surface-card">
                <h2>Technical approach</h2>
                <ul className="item-list">
                  {project.approach.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ) : null}
          {project.contribution ? (
            <Reveal>
              <article className="detail-block surface-card">
                <h2>My contribution</h2>
                <p>{project.contribution}</p>
              </article>
            </Reveal>
          ) : null}
          {project.constraints?.length ? (
            <Reveal>
              <article className="detail-block surface-card">
                <h2>Scope and evidence notes</h2>
                <ul className="item-list">
                  {project.constraints.map((constraint) => (
                    <li key={constraint}>{constraint}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ) : null}
          {project.nextSteps?.length ? (
            <Reveal>
              <article className="detail-block surface-card">
                <h2>Next steps</h2>
                <ul className="item-list">
                  {project.nextSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ) : null}
          <Reveal delay={0.04}>
            <article className="detail-block surface-card">
              <h2>Current development status</h2>
              <p>{project.status}</p>
            </article>
          </Reveal>
        </div>

        <div className="project-detail__actions">
          <Button to="/projects" variant="secondary">Explore more projects</Button>
          <Button to="/contact" variant="primary">Discuss a related idea</Button>
          {project.externalUrl ? (
            <Button href={project.externalUrl} target="_blank" rel="noreferrer" variant="ghost">
              Open GitHub repository
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
