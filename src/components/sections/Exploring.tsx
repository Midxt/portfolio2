import { Bot, Cpu, Layers, PencilRuler, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { interestAreas } from '../../data/interests';
import { cn } from '../../lib/utils';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

const icons = {
  sparkles: Sparkles,
  cpu: Cpu,
  bot: Bot,
  layers: Layers,
  drafting: PencilRuler,
} as const;

export function Exploring() {
  const [activeId, setActiveId] = useState(interestAreas[0]?.id ?? '');

  return (
    <Section
      id="exploring"
      eyebrow="Interests"
      title="What I'm exploring."
      description="Broader areas of interest and development — presented as ongoing exploration rather than claimed mastery."
    >
      <div className="grid-2">
        {interestAreas.map((area, index) => {
          const Icon = icons[area.icon];
          const active = activeId === area.id;
          return (
            <Reveal key={area.id} delay={index * 0.04}>
              <button
                type="button"
                className={cn(
                  'interest-card surface-card',
                  active && 'interest-card--active',
                )}
                aria-expanded={active}
                onClick={() =>
                  setActiveId((current) => (current === area.id ? '' : area.id))
                }
              >
                <div className="interest-card__icon" aria-hidden="true">
                  <Icon size={18} />
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                {active ? (
                  <div className="interest-card__details">
                    <ul className="item-list">
                      {area.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p style={{ marginTop: '0.9rem', color: 'var(--accent)' }}>
                    View focus areas
                  </p>
                )}
              </button>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
