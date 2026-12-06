import { Bot, Box, Code2, Cpu, FileText, FlaskConical, Layers3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { expertiseAreas } from '../../data/expertise';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

const icons = {
  code: Code2,
  cpu: Cpu,
  cube: Box,
  fileText: FileText,
  bot: Bot,
  layers: Layers3,
  flask: FlaskConical,
} as const;

export function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Expertise"
      title="What I do."
      description="Connected areas spanning software, physical systems, design, research, documentation, and graphics."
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
                {area.primaryTool ? (
                  <p className="expertise-card__primary-tool">
                    <strong>Primary CAD software:</strong> {area.primaryTool}
                  </p>
                ) : null}
                {area.relatedProjects ? (
                  <div className="expertise-card__projects" aria-label="Related embedded systems projects">
                    <span>Related projects</span>
                    {area.relatedProjects.map((project) => (
                      <Link key={project.slug} to={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
