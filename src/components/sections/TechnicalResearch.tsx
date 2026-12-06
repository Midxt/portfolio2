import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { researchEntries } from '../../data/research';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

const solarResearch = projects.find((project) => project.id === 'solar-dryer-research');

function SolarResearchFeature() {
  if (!solarResearch) return null;

  const scales = [...new Set(solarResearch.measurements?.map((item) => item.scale) ?? [])];

  return (
    <Reveal>
      <article className="research-feature surface-card">
        <div className="research-feature__header">
          <span className="chip chip--accent">Published Research</span>
          <span className="chip">Second author · Research contributor</span>
        </div>
        <h3>{solarResearch.publicationTitle}</h3>
        <p className="research-feature__authors">
          {solarResearch.authors?.join(' · ')}
          <span>Summit University Offa, Kwara, Nigeria</span>
        </p>
        <p>{solarResearch.description}</p>

        <div className="research-feature__body">
          <div>
            <h4>Methodology</h4>
            <ul className="item-list">
              {solarResearch.approach?.map((step) => <li key={step}>{step}</li>)}
              <li>Compare reported drying conditions and product observations.</li>
            </ul>
            <h4>Reported observations</h4>
            <ul className="item-list">
              {solarResearch.outcomes?.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
          </div>

          <div className="research-measurements">
            <h4>Reported average measurements</h4>
            {scales.map((scale) => {
              const measurements = solarResearch.measurements?.filter((item) => item.scale === scale) ?? [];
              const maximum = Math.max(...measurements.map((item) => item.value));
              const unit = measurements[0]?.unit ?? '';
              return (
                <div className="research-measurements__group" key={scale}>
                  <p>{scale === 'temperature' ? 'Temperature' : 'Relative humidity'}</p>
                  {measurements.map((measurement) => (
                    <div className="research-measurement" key={measurement.label}>
                      <div className="research-measurement__label">
                        <span>{measurement.label}</span>
                        <strong>{measurement.value.toFixed(2)}{unit}</strong>
                      </div>
                      <div className="research-measurement__track" aria-hidden="true">
                        <span style={{ width: `${(measurement.value / maximum) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
            <p className="research-measurements__note">
              Bars use a separate scale for temperature and humidity.
            </p>
          </div>
        </div>

        <Link className="btn btn--secondary" to={`/projects/${solarResearch.slug}`}>
          View research case study
        </Link>
      </article>
    </Reveal>
  );
}

export function TechnicalResearch({ featuredOnly = false }: { featuredOnly?: boolean }) {
  return (
    <Section
      id="research"
      eyebrow="Research and engineering intelligence"
      title={featuredOnly ? 'Published research.' : 'Research and technical exploration.'}
      description={featuredOnly
        ? 'A published contribution to applied solar-drying research, with reported study conditions and observations.'
        : 'Published research appears separately from ongoing investigations so that findings, methods, and development stages remain clear.'}
    >
      <SolarResearchFeature />
      {!featuredOnly ? (
        <div className="research-explorations">
          <div className="section-heading">
            <p className="eyebrow">Ongoing inquiry</p>
            <h3>Questions I’m investigating.</h3>
          </div>
          <div className="grid-2">
            {researchEntries.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 0.035}>
                <article className="experience-card surface-card">
                  <span className="chip chip--accent">{entry.status}</span>
                  <h4>{entry.title}</h4>
                  <p><strong>Research question:</strong> {entry.question}</p>
                  <p><strong>Motivation:</strong> {entry.motivation}</p>
                  <h5>Investigation</h5>
                  <ul className="item-list">
                    {entry.approach.map((step) => <li key={step}>{step}</li>)}
                  </ul>
                  <h5>Tools and references</h5>
                  <ul className="tag-list" aria-label={`${entry.title} tools and references`}>
                    {entry.tools.map((tool) => <li className="chip" key={tool}>{tool}</li>)}
                  </ul>
                  <p><strong>Scope:</strong> {entry.findings}</p>
                  {entry.relatedProject ? (
                    <Link className="btn btn--ghost" to={`/projects/${entry.relatedProject.slug}`}>
                      View related project: {entry.relatedProject.title}
                    </Link>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      ) : null}
    </Section>
  );
}
