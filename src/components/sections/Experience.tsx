import { experienceItems } from '../../data/experience';
import { awards, certifications } from '../../data/recognitions';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';

export function Experience({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const visibleItems = featuredOnly
    ? experienceItems.filter((item) => ['tutoring', 'siwes', 'electrical-solar'].includes(item.id))
    : experienceItems;

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Technical experience, education, and practical work."
      description="A combination of tutoring, engineering placements, systems work, research, and technical communication."
    >
      <div className="grid-2">
        {visibleItems.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05}>
            <article className="experience-card surface-card">
              <h3>{item.title}</h3>
              {item.organization ? <p className="experience-card__organization">{item.organization}</p> : null}
              {item.period ? <span className="chip experience-card__period">{item.period}</span> : null}
              <p>{item.summary}</p>
              {item.highlights.length ? (
                <ul className="item-list">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : null}
              {item.id === 'tutoring' ? (
                <div className="experience-card__link">
                  <Button to="/tutoring" variant="secondary">Explore teaching &amp; tutoring</Button>
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
      {!featuredOnly ? (
        <div className="recognition-groups">
          <section className="recognition-group" aria-labelledby="certifications-title">
            <h2 id="certifications-title">Certifications</h2>
            {certifications.length ? (
              <div className="grid-2">
                {certifications.map((certification) => (
                  <article className="experience-card surface-card" key={certification.title}>
                    <h3>{certification.title}</h3>
                    <p>{certification.issuer}</p>
                    {certification.year ? <span className="chip">{certification.year}</span> : null}
                    {certification.url ? <p><a href={certification.url} target="_blank" rel="noreferrer">View credential</a></p> : null}
                  </article>
                ))}
              </div>
            ) : (
              <p className="recognition-placeholder">Certification details will be added when you share the records.</p>
            )}
          </section>
          <section className="recognition-group" aria-labelledby="awards-title">
            <h2 id="awards-title">Awards</h2>
            {awards.length ? (
              <div className="grid-2">
                {awards.map((award) => (
                  <article className="experience-card surface-card" key={award.title}>
                    <h3>{award.title}</h3>
                    <p>{award.organization}</p>
                    {award.year ? <span className="chip">{award.year}</span> : null}
                    {award.context ? <p>{award.context}</p> : null}
                    {award.url ? <p><a href={award.url} target="_blank" rel="noreferrer">View certificate</a></p> : null}
                  </article>
                ))}
              </div>
            ) : (
              <p className="recognition-placeholder">Award details will be added when you share the records.</p>
            )}
          </section>
        </div>
      ) : null}
      {featuredOnly ? (
        <div className="projects__more">
          <Button to="/experience" variant="secondary">Explore my experience</Button>
        </div>
      ) : null}
    </Section>
  );
}
