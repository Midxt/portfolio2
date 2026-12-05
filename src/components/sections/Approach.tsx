import { approachSteps } from '../../data/approach';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Approach() {
  return (
    <Section
      id="approach"
      eyebrow="Method"
      title="How I approach problems."
      description="A simple process grounded in curiosity, analysis, practical experimentation, and continuous improvement."
    >
      <div className="approach-track">
        {approachSteps.map((step, index) => (
          <Reveal key={step.id} delay={index * 0.05}>
            <article className="approach-step surface-card">
              <div className="approach-step__index">{index + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
