import { skillGroups } from '../../data/skills';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technical skills."
      description="Tools and capabilities I use and continue developing — without artificial proficiency scores."
    >
      <div className="grid-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.id} delay={index * 0.04}>
            <article className="skill-card surface-card">
              <h3>{group.title}</h3>
              <ul className="tag-list" aria-label={group.title}>
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
