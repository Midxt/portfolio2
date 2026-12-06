import { experienceItems } from '../../data/experience';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Experience and professional development."
      description="Practical experience built through teaching, continuous technical practice, and hands-on exploration."
    >
      <div className="grid-2">
        {experienceItems.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05}>
            <article className="experience-card surface-card">
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <ul className="item-list">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {item.id === 'tutoring' ? (
                <div className="experience-card__link">
                  <Button to="/tutoring" variant="secondary">Explore teaching &amp; tutoring</Button>
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
