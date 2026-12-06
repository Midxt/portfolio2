import { education } from '../../data/education';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Computer Engineering at Summit University Offa."
      description="Academic study at Kola Balogun College of AI and Digital Engineering, complemented by technical projects and research."
    >
      <div className="split">
        <Reveal>
          <div className="prose">
            {education.narrative.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{education.summary}</p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <article className="education-card surface-card">
            <p className="eyebrow">Academic profile</p>
            <h3
              style={{
                margin: '0 0 0.35rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
              }}
            >
              {education.programme}
            </h3>
            <p>{education.institution}</p>
            <div className="education-meta" aria-label="Current programme details">
              <span className="chip">{education.college}</span>
              <span className="chip">{education.level}</span>
              <span className="chip">Expected graduation: {education.expectedGraduation}</span>
            </div>
            <div className="education-meta">
              {education.interests.map((interest) => (
                <span key={interest} className="chip">
                  {interest}
                </span>
              ))}
            </div>
            <div className="timeline-item surface-card">
                  <strong>Documented course work</strong>
              <ul className="item-list">
                {education.coursework.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </div>
            <div className="timeline">
              <div className="timeline-item surface-card">
                <strong>Programme focus</strong>
                <p>
                  Connecting computing principles with electronics, systems
                  thinking, and engineering design practice.
                </p>
              </div>
              <div className="timeline-item surface-card">
                <strong>Complementary exploration</strong>
                <p>
                  Software development, modelling, robotics, documentation, and
                  intelligent systems studied alongside formal coursework.
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
