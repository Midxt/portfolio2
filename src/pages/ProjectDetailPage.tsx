import { ArrowLeft } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getProjectBySlug } from '../data/projects';
import { Button } from '../components/ui/Button';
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
          <Link to="/projects" className="btn btn--ghost" style={{ marginBottom: '1.5rem' }}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to projects
          </Link>

          <div className="project-detail__hero">
            <div>
              <p className="eyebrow">{project.statusLabel}</p>
              <h1
                style={{
                  margin: '0 0 1rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 5vw, 3.75rem)',
                  letterSpacing: '-0.04em',
                  lineHeight: 1.05,
                }}
              >
                {project.title}
              </h1>
              <p style={{ color: 'var(--muted)', maxWidth: '46rem' }}>
                {project.overview}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
                {project.technologies.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.images.length > 0 ? (
              <div className="project-detail__gallery">
                {project.images.map((image) => (
                  <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
                ))}
              </div>
            ) : null}
          </div>
        </Reveal>

        <div className="grid-2">
          <Reveal>
            <article className="detail-block surface-card">
              <h2>Background and motivation</h2>
              <p>{project.background}</p>
            </article>
          </Reveal>
          <Reveal delay={0.04}>
            <article className="detail-block surface-card">
              <h2>Problem statement</h2>
              <p>{project.problem}</p>
            </article>
          </Reveal>
          <Reveal>
            <article className="detail-block surface-card">
              <h2>Project objectives</h2>
              <ul className="item-list">
                {project.objectives.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.04}>
            <article className="detail-block surface-card">
              <h2>Proposed solution</h2>
              <p>{project.proposedSolution}</p>
            </article>
          </Reveal>
          <Reveal>
            <article className="detail-block surface-card">
              <h2>System architecture or workflow</h2>
              <ul className="item-list">
                {project.architecture.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.04}>
            <article className="detail-block surface-card">
              <h2>My contribution</h2>
              <p>{project.contribution}</p>
            </article>
          </Reveal>
          <Reveal>
            <article className="detail-block surface-card">
              <h2>Challenges and considerations</h2>
              <ul className="item-list">
                {project.challenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.04}>
            <article className="detail-block surface-card">
              <h2>Current stage and next steps</h2>
              <p>{project.statusLabel}</p>
              <ul className="item-list" style={{ marginTop: '0.85rem' }}>
                {project.futureImprovements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <Button to="/contact" variant="primary">
            Discuss a related idea
          </Button>
        </div>
      </div>
    </div>
  );
}
