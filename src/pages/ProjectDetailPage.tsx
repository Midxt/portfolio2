import { ArrowLeft } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getProjectBySlug, projectCategoryLabels } from '../data/projects';
import { Button } from '../components/ui/Button';
import { ProjectVisual } from '../components/ui/ProjectVisual';
import { Reveal } from '../components/ui/Reveal';

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal>
      <article className="detail-block surface-card">
        <h2>{title}</h2>
        <ul className="item-list">
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </article>
    </Reveal>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <div className={`project-detail project-detail--${project.visual}`}>
      <div className="container">
        <Reveal>
          <Link to="/projects" className="btn btn--ghost project-detail__back">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to projects
          </Link>

          <header className="project-detail__hero surface-card">
            <div className="project-detail__intro">
              <p className="eyebrow">{projectCategoryLabels[project.category]}</p>
              <h1 className="project-detail__title">{project.title}</h1>
              <span className="chip chip--accent">{project.status}</span>
              <p className="project-detail__summary">{project.description}</p>
            </div>
            <div className={`project-detail__visuals${project.images.length > 1 ? ' project-detail__visuals--multi' : ''}`}>
              {project.images.length ? (
                project.images.map((image) => (
                  <figure className="project-detail__figure surface-card" key={image.src}>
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
          {project.objectives?.length ? <DetailList title="Objectives" items={project.objectives} /> : null}
          <DetailList title="Technical focus" items={project.focusAreas} />
          {project.approach?.length ? <DetailList title="Approach" items={project.approach} /> : null}
          {project.contribution ? (
            <Reveal>
              <article className="detail-block detail-block--contribution surface-card">
                <p className="eyebrow">Personal contribution</p>
                <p>{project.contribution}</p>
              </article>
            </Reveal>
          ) : null}
          {project.architecture?.length ? (
            <Reveal>
              <article className="detail-block surface-card project-architecture">
                <p className="eyebrow">{project.visual === 'lpg' ? 'Proposed functional modules' : 'Conceptual architecture'}</p>
                <h2>{project.visual === 'lpg' ? 'Functional modules' : 'System layers'}</h2>
                <ol className="project-architecture__flow">
                  {project.architecture.map((layer, index) => (
                    <li key={layer}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <strong>{layer}</strong>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          ) : null}
          {project.modules?.length ? <DetailList title="Proposed modules" items={project.modules} /> : null}
          {project.features?.length ? (
            <Reveal>
              <article className="detail-block surface-card">
                <h2>Capabilities and development stage</h2>
                <ul className="project-features">
                  {project.features.map((feature) => (
                    <li key={feature.name}>
                      <span>{feature.name}</span>
                      <span className="chip">{feature.stage}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ) : null}
          {project.measurements?.length ? (
            <Reveal>
              <article className="detail-block surface-card">
                <h2>Reported experimental conditions</h2>
                <dl className="project-measurements">
                  {project.measurements.map((measurement) => (
                    <div key={measurement.label}>
                      <dt>{measurement.label}</dt>
                      <dd>{measurement.value.toFixed(2)}{measurement.unit}</dd>
                    </div>
                  ))}
                </dl>
                <p className="form-note">Reported averages from the study.</p>
              </article>
            </Reveal>
          ) : null}
          {project.outcomes?.length ? <DetailList title="Reported findings" items={project.outcomes} /> : null}
          {project.technologies.length ? (
            <Reveal>
              <article className="detail-block surface-card">
                <h2>Tools and technologies</h2>
                <ul className="tag-list" aria-label="Tools and technologies">
                  {project.technologies.map((technology) => <li key={technology} className="chip">{technology}</li>)}
                </ul>
              </article>
            </Reveal>
          ) : null}
        </div>

        <div className="project-detail__actions">
          <Button to="/projects" variant="secondary">Explore more projects</Button>
          <Button to="/contact" variant="primary">Discuss a related idea</Button>
          {project.externalUrl ? (
            <Button href={project.externalUrl} target="_blank" rel="noreferrer" variant="ghost">
              Open project repository
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
