import { learningMilestones } from '../../data/learning';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Learning() {
  return (
    <Section
      id="learning"
      eyebrow="Learning"
      title="Always learning, always building."
      description="A living view of continuous technical development. New milestones can be added over time without redesigning this section."
    >
      <div className="grid-2">
        {learningMilestones.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.03}>
            <article className="learning-card surface-card">
              <span className="chip chip--accent">{item.area}</span>
              <h3 style={{ marginTop: '0.85rem' }}>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
