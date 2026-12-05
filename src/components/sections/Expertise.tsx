import { Box, Code2, FileText, Users } from 'lucide-react';
import { expertiseAreas } from '../../data/expertise';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

const icons = {
  code: Code2,
  cube: Box,
  fileText: FileText,
  users: Users,
} as const;

export function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Expertise"
      title="What I do."
      description="Areas I actively work in and continue developing through study, practice, and collaboration."
    >
      <div className="grid-2">
        {expertiseAreas.map((area, index) => {
          const Icon = icons[area.icon];
          return (
            <Reveal key={area.id} delay={index * 0.05}>
              <article className="expertise-card surface-card">
                <div className="expertise-card__icon" aria-hidden="true">
                  <Icon size={18} />
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <ul className="item-list">
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
