import { principles } from '../../data/principles';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Principles() {
  return (
    <Section
      id="principles"
      eyebrow="Principles"
      title="What guides my work."
      description="A small set of working principles that shape how I learn, build, and collaborate."
    >
      <div className="grid-2">
        {principles.map((principle, index) => (
          <Reveal key={principle.id} delay={index * 0.04}>
            <article className="principle-card surface-card">
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
