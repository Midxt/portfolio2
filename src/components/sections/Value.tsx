import { valueProps } from '../../data/principles';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Value() {
  return (
    <Section
      id="value"
      eyebrow="Collaboration"
      title="What I bring to the table."
      description="A concise view of the perspectives and habits I can contribute to a project or collaboration."
    >
      <Reveal>
        <article className="value-card surface-card">
          <ul className="item-list">
            {valueProps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </Reveal>
    </Section>
  );
}
